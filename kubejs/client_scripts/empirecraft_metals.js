// Hide duplicate plates after their recipes are unified.
RecipeViewerEvents.removeEntries('item', event => {
  ['magistuarmory:steel_plate', 'antiquelegacy:iron_plate'].forEach(id => event.remove(id))
})
