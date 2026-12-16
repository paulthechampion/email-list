import { FETCH_SURVEYS } from "../actions/types"

// null until the first fetch finishes, then an array (newest first)
export default function surveyReducer(state = null, action) {
    switch (action.type) {
        case FETCH_SURVEYS:
            return action.payload
        default:
            return state
    }
}
