import axios from "axios"
import { FETCH_USER, FETCH_SURVEYS } from "./types"

export const fetchUser = () => async dispatch => {
    try {
        const res = await axios.get("/auth/api/current_user")
        dispatch({ type: FETCH_USER, payload: res.data })
    } catch (err) {
        dispatch({ type: FETCH_USER, payload: false })
    }
}

export const handleToken = token => async dispatch => {
    try {
        const res = await axios.post("/api/stripe", token)
        dispatch({ type: FETCH_USER, payload: res.data })
    } catch (err) {
        window.alert((err.response && err.response.data && err.response.data.error) || "The payment did not go through.")
    }
}

// Returns an error message, or null when the survey was sent
export const submitSurvey = (values, history) => async dispatch => {
    try {
        const res = await axios.post("/api/surveys", values)
        dispatch({ type: FETCH_USER, payload: res.data })
        history.push("/surveys")
        return null
    } catch (err) {
        return (err.response && err.response.data && err.response.data.error) || "We could not send that survey. Please try again."
    }
}

export const fetchSurveys = () => async dispatch => {
    try {
        const res = await axios.get("/api/surveys")
        dispatch({ type: FETCH_SURVEYS, payload: res.data })
    } catch (err) {
        dispatch({ type: FETCH_SURVEYS, payload: [] })
    }
}
