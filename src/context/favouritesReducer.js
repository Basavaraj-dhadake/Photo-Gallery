
export function favouritesReducer(state, action) {
  switch (action.type) {
    case 'TOGGLE_FAVOURITE': {
      const next = new Set(state)
      if (next.has(action.payload)) {
        next.delete(action.payload)
      } else {
        next.add(action.payload)
      }
      return next
    }

    case 'INIT': {
      // action.payload is an array of id strings from localStorage
      return new Set(action.payload)
    }

    default:
      return state
  }
}

// The initial state is an empty Set
export const initialFavourites = new Set()
