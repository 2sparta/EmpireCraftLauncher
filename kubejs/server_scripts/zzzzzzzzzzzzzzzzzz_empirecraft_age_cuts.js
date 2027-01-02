// Empirecraft age policy, part two: the industrial half of Create's addons.
//
// Create: Atmospherics and Create: Aeronautics ship under all-rights-reserved licences, so
// their jars are never opened. Everything here is cut at the data level instead: no recipe
// may produce the listed items, and the items are hidden from creative and recipe viewers.
// Existing items in a saved world stay; nothing new can be obtained.
//
// The first cut of Create itself (steam engine, empty burner) and of Create Big Cannons was made inside
// their own MIT jars (see docs/create-age-cuts.md). Everything else of Create is cut here, so the jar stays as it is.

// Sails, masts, anchors and weather are the medieval half of Atmospherics and stay.
// Greenhouses with powered grow lights, the radiator loop and the electronic instruments go.
const ATMOSPHERICS_CUT = [
  'aeronauticswinds:greenhouse_radiator',
  'aeronauticswinds:creative_greenhouse_radiator',
  'aeronauticswinds:grow_light',
  'aeronauticswinds:infrared_grow_light',
  'aeronauticswinds:climate_sensor',
  'aeronauticswinds:steam_flap_valve',
  'aeronauticswinds:wind_rider',
  'aeronauticswinds:wind_rider_handles',
  'aeronauticswinds:hot_water_bucket',
  'aeronauticswinds:cold_water_bucket'
];

// Aeronautics: airship envelopes, ropes and bearings stay; propellers, jet engines, motor
// wheels and electronic sensors go.
const AERONAUTICS_CUT = [
  'aeronautics:propeller_bearing',
  'aeronautics:gyroscopic_propeller_bearing',
  'aeronautics:smart_propeller',
  'aeronautics:wooden_propeller',
  'aeronautics:andesite_propeller',
  'aeronautics:mounted_potato_cannon',
  'aeronautics:aviators_goggles',
  'aeronautics:steam_vent',
  'aeronautics:adjustable_burner',
  'offroad:wheel_mount',
  'offroad:large_tire',
  'offroad:monstrous_tire',
  'offroad:small_tire',
  'offroad:tire',
  'offroad:rockcutting_wheel',
  'offroad:borehead_bearing',
  'simulated:engine_assembly',
  'simulated:incomplete_engine_assembly',
  'simulated:black_portable_engine',
  'simulated:blue_portable_engine',
  'simulated:brown_portable_engine',
  'simulated:cyan_portable_engine',
  'simulated:gray_portable_engine',
  'simulated:green_portable_engine',
  'simulated:light_blue_portable_engine',
  'simulated:light_gray_portable_engine',
  'simulated:lime_portable_engine',
  'simulated:magenta_portable_engine',
  'simulated:orange_portable_engine',
  'simulated:pink_portable_engine',
  'simulated:purple_portable_engine',
  'simulated:red_portable_engine',
  'simulated:white_portable_engine',
  'simulated:yellow_portable_engine',
  'simulated:laser_pointer',
  'simulated:laser_sensor',
  'simulated:optical_sensor',
  'simulated:altitude_sensor',
  'simulated:velocity_sensor',
  'simulated:gimbal_sensor',
  'simulated:analog_transmission',
  'simulated:directional_gearshift',
  'simulated:directional_linked_receiver',
  'simulated:modulating_linked_receiver',
  'simulated:linked_typewriter',
  'simulated:redstone_accumulator',
  'simulated:redstone_inductor',
  'simulated:redstone_magnet'
];

// Airships: envelopes, levitite and the gyroscope only served the burners and propellers above. Ropes, winches, springs,
// the ship's wheel, the assembler and the Archimedes screw stay.
const AIRSHIP_CUT = [
  'aeronautics:end_stone_powder',
  'aeronautics:levitite',
  'aeronautics:pearlescent_levitite',
  'aeronautics:levitite_blend_bucket',
  'simulated:gyroscopic_mechanism',
  'simulated:incomplete_gyroscopic_mechanism',
  'simulated:throttle_lever',
  'simulated:docking_connector',
  'simulated:plunger_launcher'
];

// Grab handles are banned outright: pack-fixes also refuses to place them and to hold on to those already standing.
const HANDLE_CUT = ['simulated:iron_handle', 'simulated:copper_handle'];

const DYES = ['white', 'orange', 'magenta', 'light_blue', 'yellow', 'lime', 'pink', 'gray',
  'light_gray', 'cyan', 'purple', 'blue', 'brown', 'green', 'red', 'black'];
DYES.forEach(dye => AIRSHIP_CUT.push(`aeronautics:${dye}_envelope`, `aeronautics:${dye}_envelope_encased_shaft`));
DYES.forEach(dye => HANDLE_CUT.push(`simulated:${dye}_handle`));

// Create before steam. What stays: water wheels and windmills, the hand crank, shafts, cogs, belts, chain drives and
// clutches, the millstone, press, mixer, saw, drill, plough and harvester, pistons, gantries, bearings, pulleys and
// chassis, plain chutes, funnels and depots, pipes, pumps, tanks and spouts, bells, clocks, seats,
// sails, masonry, and schematics drawn by quill.
const CREATE_CUT = [
  // blaze burners and steam
  'empty_blaze_burner', 'blaze_burner', 'blaze_cake', 'blaze_cake_base', 'creative_blaze_cake',
  'steam_engine', 'steam_whistle', 'flywheel', 'furnace_minecart_contraption',
  // electron tubes, wireless and logic
  'electron_tube', 'rose_quartz', 'polished_rose_quartz', 'rose_quartz_lamp', 'rose_quartz_block', 'rose_quartz_tiles',
  'small_rose_quartz_tiles', 'nixie_tube', 'display_link', 'display_board', 'redstone_link', 'linked_controller',
  'transmitter', 'pulse_repeater', 'pulse_extender', 'pulse_timer', 'powered_latch', 'powered_toggle_latch',
  'redstone_contact', 'elevator_pulley', 'contraption_controls', 'content_observer', 'stockpile_switch',
  'sequenced_gearshift', 'rotation_speed_controller', 'adjustable_chain_gearshift', 'controller_rail',
  // machines that work like hands, precision mechanics, automatic storage
  'brass_hand', 'deployer', 'mechanical_arm', 'mechanical_crafter', 'crafter_slot_cover', 'mechanical_roller',
  'precision_mechanism', 'incomplete_precision_mechanism', 'brass_funnel', 'brass_tunnel', 'smart_chute', 'smart_fluid_pipe',
  'attribute_filter', 'item_vault', 'item_hatch', 'portable_storage_interface', 'portable_fluid_interface',
  'encased_fan', 'propeller', 'nozzle', 'chain_conveyor',
  // the parcel network and cardboard
  'packager', 'repackager', 'package_frogport', 'package_filter', 'stock_link', 'stock_ticker', 'redstone_requester',
  'factory_gauge', 'shopping_list', 'cardboard', 'cardboard_block', 'bound_cardboard_block', 'pulp', 'cardboard_helmet',
  'cardboard_chestplate', 'cardboard_leggings', 'cardboard_boots', 'cardboard_sword',
  'cardboard_package_12x12', 'cardboard_package_12x10', 'cardboard_package_10x12', 'cardboard_package_10x8',
  'rare_creeper_package', 'rare_darcy_package', 'rare_evan_package', 'rare_jinx_package', 'rare_kryppers_package',
  'rare_simi_package', 'rare_starlotte_package', 'rare_thunder_package', 'rare_up_package', 'rare_vector_package',
  // railways and rolled iron
  'track', 'incomplete_track', 'track_station', 'track_signal', 'track_observer', 'controls', 'schedule', 'train_door',
  'train_trapdoor', 'railway_casing', 'sturdy_sheet', 'unprocessed_obsidian_sheet', 'powdered_obsidian',
  'industrial_iron_block', 'industrial_iron_window', 'industrial_iron_window_pane', 'weathered_iron_block',
  'weathered_iron_window', 'weathered_iron_window_pane', 'metal_girder',
  // engineer's kit except the goggles, diving suits, the printing cannon (quill, paper and table stay: the drafting posters are drawn from them)
  'copper_backtank', 'copper_backtank_placeable', 'netherite_backtank', 'netherite_backtank_placeable',
  'copper_diving_helmet', 'copper_diving_boots', 'netherite_diving_helmet', 'netherite_diving_boots', 'extendo_grip',
  'potato_cannon', 'handheld_worldshaper', 'wand_of_symmetry', 'schematicannon',
  // sorcery
  'refined_radiance', 'refined_radiance_casing', 'shadow_steel', 'shadow_steel_casing', 'chromatic_compound',
  'haunted_bell', 'mysterious_cuckoo_clock', 'creative_motor'
].concat(DYES.map(dye => `${dye}_postbox`)).map(id => `create:${id}`);

// Shows the armour of a block in modern figures and is built around a precision mechanism.
const CANNON_CUT = ['createbigcannons:block_armor_inspection_tool'];

const AGE_CUT_OUTPUTS = ATMOSPHERICS_CUT.concat(AERONAUTICS_CUT, AIRSHIP_CUT, HANDLE_CUT, CREATE_CUT, CANNON_CUT);

ServerEvents.recipes(event => {
  // Parts that stay but were made of cut ones.
  const iron = 'tfc:metal/ingot/wrought_iron';
  ['rope_connector', 'rope_winch', 'swivel_bearing'].forEach(id =>
    event.replaceInput({ output: `simulated:${id}` }, 'create:industrial_iron_block', iron));
  event.replaceInput({ output: 'aeronauticswinds:hawse_pipe' }, 'create:industrial_iron_block', iron);
  event.replaceInput({ output: 'aeronauticswinds:captains_hat' }, 'create:goggles', '#c:leathers');
  event.replaceInput({ output: 'simulated:navigation_table' }, 'create:precision_mechanism', 'minecraft:compass');
  event.replaceInput({ output: 'create:clockwork_bearing' }, 'create:electron_tube', 'minecraft:clock');

  AGE_CUT_OUTPUTS.forEach(output => event.remove({ output }));

  // Work of the cut machines: the deployer, the crafter and the fan; nothing heats a basin any more either.
  ['create:deploying', 'create:mechanical_crafting', 'create:sequenced_assembly', 'create:splashing', 'create:haunting',
    'createbigcannons:melting'].forEach(type => event.remove({ type }));
  event.forEachRecipe({}, recipe => {
    const heat = recipe.json.get('heat_requirement');
    if (heat && heat.asString != 'none') event.remove({ id: recipe.getId() });
  });
  // Cardboard books, frames and tags, and the coal minecart.
  ['name_tag', 'item_frame', 'book'].forEach(id => event.remove({ id: `create:crafting/appliances/${id}` }));
  event.remove({ output: 'minecraft:furnace_minecart' });
  event.remove({ id: 'aeronautics:crushing/end_stone_powder' });
  event.remove({ id: 'simulated:handle_undye' });

  // What only the crafter and the deployer could put together is made at the crafting table.
  event.shaped('create:crushing_wheel', ['AAA', 'PSP', 'AAA'],
    { A: 'create:andesite_alloy', P: '#minecraft:planks', S: '#c:stones' }).id('empirecraft:age/crushing_wheel');
  event.shaped('aeronauticswinds:medium_anchor', [' C ', 'LIL', 'PIP'],
    { C: 'minecraft:chain', L: '#minecraft:logs', I: iron, P: 'tfc:metal/sheet/wrought_iron' }).id('empirecraft:age/medium_anchor');
  event.shaped('aeronauticswinds:large_anchor', ['PIP', 'PAP', 'PIP'],
    { A: 'aeronauticswinds:medium_anchor', I: iron, P: 'tfc:metal/sheet/wrought_iron' }).id('empirecraft:age/large_anchor');

  // Parts that only feed the cut machines, so their assembly recipes go too.
  event.remove({ id: /^aeronauticswinds:(greenhouse|grow_light|radiator|climate_sensor|steam_flap)/ });
  event.remove({ id: /^aeronautics:(propeller|steam_vent|potato_cannon)/ });
  event.remove({ id: /^offroad:(wheel|tire|large_tire|monstrous_tire|small_tire|borehead)/ });
  event.remove({ id: /^simulated:(engine|portable_engine|laser|optical_sensor|altitude_sensor|velocity_sensor|gimbal_sensor)/ });
});

ServerEvents.tags('item', event => {
  event.add('empirecraft:hidden', AGE_CUT_OUTPUTS);
  event.add('c:hidden_from_recipe_viewers', AGE_CUT_OUTPUTS);
});

// Pages of the recipe book with nothing left to show but the cut machines themselves.
RecipeViewerEvents.removeCategories(event => {
  event.remove(['fan_washing', 'fan_smoking', 'fan_blasting', 'fan_haunting', 'deploying', 'mechanical_crafting',
    'automatic_shaped', 'sequenced_assembly', 'mystery_conversion'].map(id => `create:${id}`));
});
