import React, { useEffect } from "react"
import { connect } from "react-redux"
import { Link } from "react-router-dom"
import { fetchSurveys } from "../../actions"
import Icon from "../Icon"

const formatDate = d => d ? new Date(d).toLocaleDateString(undefined, { day: "numeric", month: "short", year: "numeric" }) : "—"

function SurveyCard({ survey }) {
    const yes = survey.yes || 0
    const no = survey.no || 0
    const total = yes + no
    const yesPct = total ? Math.round((yes / total) * 100) : 0
    const reached = survey.recipientCount || 0

    return (
        <article className="survey">
            <div className="survey-main">
                <div className="survey-top">
                    <h3>{survey.title}</h3>
                    <span className={`status ${total ? "status-live" : ""}`}>{total ? "Collecting answers" : "Waiting for answers"}</span>
                </div>
                <p className="survey-q">“{survey.body}”</p>
                <div className="survey-meta">
                    <span><Icon name="mail" size={16} /> {survey.subject}</span>
                    <span><Icon name="clock" size={16} /> Sent {formatDate(survey.dateSent)}</span>
                    {reached > 0 && <span><Icon name="users" size={16} /> {reached} {reached === 1 ? "recipient" : "recipients"}</span>}
                </div>
            </div>
            <div className="survey-results">
                <div className="result-row"><span>Yes</span><div className="bar"><i style={{ width: `${yesPct}%` }} /></div><b>{yes}</b></div>
                <div className="result-row"><span>No</span><div className="bar bar-muted"><i style={{ width: `${total ? 100 - yesPct : 0}%` }} /></div><b>{no}</b></div>
                <small className="muted">
                    {total ? `${total} ${total === 1 ? "answer" : "answers"}${reached ? ` · ${Math.round((total / reached) * 100)}% responded` : ""}` : "No answers yet"}
                    {survey.lastResponded ? ` · last ${formatDate(survey.lastResponded)}` : ""}
                </small>
            </div>
        </article>
    )
}

function SurveyList({ surveys, fetchSurveys }) {
    useEffect(() => { fetchSurveys() }, [fetchSurveys])

    if (!Array.isArray(surveys)) {
        return <div className="page-loading"><span className="spinner" /></div>
    }

    if (!surveys.length) {
        return (
            <div className="empty">
                <span className="empty-icon"><Icon name="send" size={28} /></span>
                <h3>No surveys yet</h3>
                <p className="muted">Write one question, paste your list, and see the answers come in here.</p>
                <Link to="/surveys/new" className="btn btn-primary"><Icon name="plus" size={18} /> Create your first survey</Link>
            </div>
        )
    }

    return (
        <section>
            <h2 className="h3 list-title">Recent surveys</h2>
            <div className="survey-list">
                {surveys.map(survey => <SurveyCard key={survey._id} survey={survey} />)}
            </div>
        </section>
    )
}

export default connect(({ surveys }) => ({ surveys }), { fetchSurveys })(SurveyList)
