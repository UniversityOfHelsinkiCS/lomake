import { sortedItems } from '../util/common'
import callBuilder from '../util/apiConnection'
/**
 * Actions and reducers are in the same file for readability
 */

export const getAllUsersAction = () => {
  const route = '/users'
  const prefix = 'GET_ALL_USERS'
  return callBuilder(route, prefix, 'get')
}

// Reducer
// You can include more app wide actions such as "selected: []" into the state

export default (state = { data: [] }, action) => {
  switch (action.type) {
    case 'GET_ALL_USERS_SUCCESS':
      return {
        ...state,
        data: sortedItems(action.response, 'lastname'),
        pending: false,
        error: false,
      }
    case 'GET_ALL_USERS_ATTEMPT':
      return {
        ...state,
        pending: true,
        error: false,
      }
    case 'GET_ALL_USERS_FAILURE':
      return {
        ...state,
        data: [],
        pending: false,
        error: true,
      }
    default:
      return state
  }
}
