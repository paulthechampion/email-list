import React, { useEffect } from "react"
import { BrowserRouter, Route, Switch, Redirect, Link } from "react-router-dom"
import { connect } from "react-redux"
import * as actions from "../actions"

import Landing from "./Landing"
import Header from "./Header"
import Dashboard from "./Dashboard"
import SurveyNew from "./surveys/SurveyNew"
import Footer from "./Footer"

// Waits for the user to load, then shows the page or sends guests home
function Private({ auth, children }) {
    if (auth === null) return <div className="page-loading"><span className="spinner" /></div>
    if (!auth) return <Redirect to="/" />
    return children
}

function NotFound() {
    return (
        <main className="container narrow center-block">
            <p className="eyebrow">404</p>
            <h1 className="h1">This page is not in your inbox.</h1>
            <p className="muted">The link may be old or mistyped.</p>
            <Link to="/" className="btn btn-primary">Go home</Link>
        </main>
    )
}

function App({ auth, fetchUser }) {
    useEffect(() => { fetchUser() }, [fetchUser])

    return (
        <BrowserRouter>
            <div className="app">
                <Header />
                <Switch>
                    <Route exact path="/" render={() => auth ? <Redirect to="/surveys" /> : <Landing auth={auth} />} />
                    <Route exact path="/welcome" component={Landing} />
                    <Route exact path="/surveys" render={() => <Private auth={auth}><Dashboard /></Private>} />
                    <Route exact path="/surveys/new" render={() => <Private auth={auth}><SurveyNew /></Private>} />
                    <Route component={NotFound} />
                </Switch>
                <Footer />
            </div>
        </BrowserRouter>
    )
}

export default connect(({ auth }) => ({ auth }), actions)(App)
