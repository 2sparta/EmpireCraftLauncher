// priority: -20000
// Field medicine: a bandage and a tourniquet, both made from what a survivor carries.
ServerEvents.recipes(event => {
  event.shapeless('empirecraft_medical:bandage', ['3x minecraft:string', 'minecraft:paper'])
  event.shapeless('empirecraft_medical:tourniquet', ['minecraft:leather', '3x minecraft:string'])
})
