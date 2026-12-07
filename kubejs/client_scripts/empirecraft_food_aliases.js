RecipeViewerEvents.removeEntries('item', event => {
  Object.keys(global.empirecraftFoodAliases).concat(global.empirecraftRetiredFoods).forEach(id => event.remove(id))
})
