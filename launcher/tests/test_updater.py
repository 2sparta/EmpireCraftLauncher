import hashlib
from pathlib import Path
import pytest
from empirecraft_launcher import updater as u

def pack(body=b"jar"):
    files = [{"path": "mods/mod.jar", "size": len(body), "sha256": hashlib.sha256(body).hexdigest(), "url": "https://cdn.modrinth.com/mod.jar"}]
    return {"sequence": 1, "_digest": "a", "profiles": {k: {"files": files} for k in ("potato", "balanced", "high")}}

def test_atomic_update_preserves_personal_data_removes_old_mods_and_repairs(tmp_path, monkeypatch):
    source = tmp_path / "source"
    source.write_bytes(b"jar")
    monkeypatch.setattr(u, "download", lambda *a, **kw: source)
    root = tmp_path / "data"
    root.mkdir()
    game = u.install_pack(root, pack(), "potato")
    (game / "options.txt").write_text("lang:uk_ua\n")
    (game / "mods/foreign.jar").write_bytes(b"foreign")
    (game / "journeymap").mkdir()
    (game / "journeymap/map.json").write_text("personal")
    game = u.install_pack(root, pack(), "potato")
    assert (game / "journeymap/map.json").read_text() == "personal"
    assert not (game / "mods/foreign.jar").exists()
    assert (game / "options.txt").read_text() == "lang:uk_ua\n"
    (game / "mods/mod.jar").write_bytes(b"bad")
    u.install_pack(root, pack(), "potato")
    assert (game / "mods/mod.jar").read_bytes() == b"jar"
    monkeypatch.setattr(u, "download", lambda *a, **kw: pytest.fail("no reinstallation for verified profile"))
    u.install_pack(root, pack(), "potato")

def test_failed_update_keeps_playable_instance_and_cleans_stage(tmp_path, monkeypatch):
    root = tmp_path / "data"
    game = root / "instances/potato/mods"
    game.mkdir(parents=True)
    (game / "old.jar").write_bytes(b"old")
    def fail(*a, **kw): raise IOError("network interrupted")
    monkeypatch.setattr(u, "download", fail)
    with pytest.raises(IOError): u.install_pack(root, pack(), "potato")
    assert (game / "old.jar").read_bytes() == b"old"
    assert not list((root / "instances").glob(".stage-*"))

def test_recover_and_symlink_rejection(tmp_path):
    backup = tmp_path / "instances/potato.previous"
    backup.mkdir(parents=True)
    (backup / "preserved").write_text("yes")
    u.recover(tmp_path)
    assert (tmp_path / "instances/potato/preserved").is_file()
    if hasattr(Path, "symlink_to"):
        link = tmp_path / "instances/potato/evil"
        try: link.symlink_to(tmp_path, target_is_directory=True)
        except OSError: pytest.skip("symlink privilege unavailable")
        with pytest.raises(u.SecurityError): u.install_pack(tmp_path, pack(), "potato")

def test_exclusive_instance_lock(tmp_path):
    with u.instance_lock(tmp_path):
        with pytest.raises(RuntimeError):
            with u.instance_lock(tmp_path): pass

def test_offline_start_uses_cache_and_names_the_pack(tmp_path, monkeypatch):
    import requests
    root = tmp_path / "data"
    root.mkdir()
    (root / "channel.json").write_bytes(b"cached")
    monkeypatch.setattr(u, "read_url", lambda *a, **k: (_ for _ in ()).throw(requests.ConnectionError("offline")))
    monkeypatch.setattr(u, "verify_manifest", lambda raw, key, **kw: {"sequence": 7, "commit": "abcdef0123456789", "_digest": "d"})
    lines = []
    manifest = u.load_manifest(root, lines.append)
    assert manifest["sequence"] == 7
    assert (root / "channel.json").read_bytes() == b"cached"
    assert any("abcdef0" in line for line in lines), lines

def test_every_channel_mirror_is_tried_before_offline_fallback(tmp_path, monkeypatch):
    import requests
    root = tmp_path / "data"
    root.mkdir()
    seen = []
    def read(url, *a, **k):
        seen.append(url)
        if len(seen) == 1: raise requests.ConnectionError("blocked")
        return b"fresh"
    monkeypatch.setattr(u, "read_url", read)
    monkeypatch.setattr(u, "verify_manifest", lambda raw, key, **kw: {"sequence": 8, "commit": "c" * 40, "_digest": "d"})
    u.load_manifest(root)
    assert seen == list(u.CHANNEL_MIRRORS)
    assert (root / "channel.json").read_bytes() == b"fresh"

def test_older_manifest_never_replaces_newer_installed_pack(tmp_path, monkeypatch):
    source = tmp_path / "source"
    source.write_bytes(b"jar")
    monkeypatch.setattr(u, "download", lambda *a, **kw: source)
    root = tmp_path / "data"
    game = u.install_pack(root, pack(), "potato")
    (game / ".pack.json").write_text('{"sequence": 99, "digest": "x", "profile": "potato"}')
    (game / "options.txt").write_text("kept\n")
    monkeypatch.setattr(u, "download", lambda *a, **kw: pytest.fail("stale manifest must not reinstall"))
    assert u.install_pack(root, pack(), "potato") == game
    assert (game / "options.txt").read_text() == "kept\n"
