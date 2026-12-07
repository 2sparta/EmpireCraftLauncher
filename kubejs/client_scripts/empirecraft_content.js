RecipeViewerEvents.removeEntries('item', event => {
  event.remove(/^create:.*(?:_door|_trapdoor)$/)
})
