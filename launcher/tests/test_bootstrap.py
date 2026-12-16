import base64
from pathlib import Path
import re
from empirecraft_launcher.security import verify_manifest
from empirecraft_launcher.updater import resources

def test_shipped_channel_signature_content_and_profile_differences():
    m = verify_manifest((resources()/"bootstrap.json").read_bytes(), base64.b64decode((resources()/"trusted-key.txt").read_text()))
    profiles = {p: {f["path"]: f for f in data["files"]} for p,data in m["profiles"].items()}
    removed = set(profiles["balanced"]) - set(profiles["potato"])
    assert len(removed) == 2
    assert any("dynamic-fps" in p for p in removed)
    assert any("sound-physics" in p for p in removed)
    high_only = set(profiles["high"]) - set(profiles["balanced"])
    assert len(high_only) == 1 and any("iris-neoforge-" in p for p in high_only)
    assert {p: f for p, f in profiles["high"].items() if p not in high_only} == profiles["balanced"]
    assert not any("iris-neoforge-" in p for p in profiles["balanced"])
    for profile in profiles.values():
        for fragment in ["TerraFirmaCraft", "empirecraft-casting-", "sodium-neoforge", "modernfix", "ferritecore", "entityculling", "ImmediatelyFast"]:
            assert any(fragment in path for path in profile), fragment
        assert not any("sulfur_gunpowder" in p or p.startswith("server/") for p in profile)
        for f in profile.values():
            if f["url"].startswith("https://raw.githubusercontent.com/"):
                assert re.search(r"/(?:Empirecraft|EmpireCraftLauncher)/[0-9a-f]{40}/", f["url"])


def test_shipped_channel_matches_all_current_pack_inputs():
    from tools.channel import build, REPO
    manifest = verify_manifest((resources()/"bootstrap.json").read_bytes(), base64.b64decode((resources()/"trusted-key.txt").read_text()))
    expected = build("HEAD", repo=REPO, url_repository="2sparta/EmpireCraftLauncher")
    def contents(pack):
        return {name: {f['path']: (f['size'], f['sha256']) for f in data['files']}
                for name, data in pack['profiles'].items()}
    assert contents(manifest) == contents(expected), "Signed bootstrap is stale relative to committed mods/configs/scripts; export and sign the complete pack"
