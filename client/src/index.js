import "./App.css"
import React from "react"
import ReactDom from "react-dom"
import { Provider } from "react-redux"
import { createStore, applyMiddleware } from "redux"
import reduxThunk from "redux-thunk"

import App from "./components/App"
import reducers from "./reducers"

// Redux store holding the signed-in user, surveys and the survey form
const store = createStore(reducers, {}, applyMiddleware(reduxThunk))

ReactDom.render(
    <Provider store={store}><App /></Provider>,
    document.querySelector("#root")
)
