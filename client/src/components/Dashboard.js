import React from "react"
import { Link } from "react-router-dom"
import { connect } from "react-redux"
import SurveyList from "./surveys/SurveyList"
import Payment from "./Payment"
import Icon from "./Icon"

function Dashboard({ auth, surveys }) {
    const loaded = Array.isArray(surveys)
    const list = loaded ? surveys : []
    const sent = list.reduce((n, s) => n + (s.recipientCount || 0), 0)
    const answers = list.reduce((n, s) => n + (s.yes || 0) + (s.no || 0), 0)
    const rate = sent ? Math.round((answers / sent) * 100) : 0
    const firstName = auth && auth.name ? auth.name.split(" ")[0] : null

    return (
        <main className="container dash">
            <div className="dash-head">
                <div>
                    <p className="eyebrow">Dashboard</p>
                    <h1 className="h1">{firstName ? `Welcome back, ${firstName}` : "Your surveys"}</h1>
                </div>
                <Link to="/surveys/new" className="btn btn-primary"><Icon name="plus" size={18} /> New survey</Link>
            </div>

            {auth && auth.credits < 1 && (
                <div className="banner">
                    <Icon name="bolt" size={20} />
                    <div><strong>You are out of credits.</strong> Add credits to send your next survey. In test mode use card 4242 4242 4242 4242.</div>
                    <Payment className="btn btn-dark btn-sm" label="Add 5 credits" />
                </div>
            )}

            <div className="stats">
                <div className="stat"><span className="stat-icon"><Icon name="mail" size={20} /></span><div><small>Surveys sent</small><strong>{list.length}</strong></div></div>
                <div className="stat"><span className="stat-icon"><Icon name="users" size={20} /></span><div><small>People reached</small><strong>{sent}</strong></div></div>
                <div className="stat"><span className="stat-icon"><Icon name="inbox" size={20} /></span><div><small>Answers</small><strong>{answers}</strong></div></div>
                <div className="stat"><span className="stat-icon"><Icon name="chart" size={20} /></span><div><small>Response rate</small><strong>{rate}%</strong></div></div>
            </div>

            <SurveyList />
        </main>
    )
}

export default connect(({ auth, surveys }) => ({ auth, surveys }))(Dashboard)
