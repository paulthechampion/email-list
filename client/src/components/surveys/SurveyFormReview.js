import React, { useState } from "react"
import { connect } from "react-redux"
import { withRouter } from "react-router-dom"
import formFields from "./formFields"
import EmailPreview from "./EmailPreview"
import Icon from "../Icon"
import * as actions from "../../actions"
import { splitEmails } from "../../utils/validateEmails"

function SurveyFormReview({ onCancel, formValues, submitSurvey, history, auth }) {
    const [sending, setSending] = useState(false)
    const [error, setError] = useState(null)
    const emails = splitEmails(formValues.recipients)

    async function send() {
        setSending(true)
        setError(null)
        const message = await submitSurvey(formValues, history)
        if (message) {
            setError(message)
            setSending(false)
        }
    }

    return (
        <div className="compose">
            <div className="card form-card">
                <h2 className="h3">Check everything before you send</h2>
                <dl className="review">
                    {formFields.filter(f => f.name !== "recipients").map(({ name, label }) => (
                        <div key={name}><dt>{label}</dt><dd>{formValues[name]}</dd></div>
                    ))}
                    <div>
                        <dt>Recipients ({emails.length})</dt>
                        <dd className="chips">
                            {emails.slice(0, 12).map(e => <span className="chip" key={e}>{e}</span>)}
                            {emails.length > 12 && <span className="chip chip-more">+{emails.length - 12} more</span>}
                        </dd>
                    </div>
                </dl>
                <p className="cost"><Icon name="bolt" size={16} /> Sending uses 1 credit. You will have {Math.max((auth ? auth.credits : 1) - 1, 0)} left.</p>
                {error && <p className="form-error" role="alert">{error}</p>}
                <div className="form-actions">
                    <button type="button" className="btn btn-ghost" onClick={onCancel} disabled={sending}><Icon name="back" size={18} /> Edit</button>
                    <button type="button" className="btn btn-primary" onClick={send} disabled={sending}>
                        {sending ? <><span className="spinner spinner-sm" /> Sending…</> : <><Icon name="send" size={18} /> Send survey</>}
                    </button>
                </div>
            </div>
            <EmailPreview values={formValues} />
        </div>
    )
}

const mapStateToProps = state => ({ formValues: state.form.surveyForm.values, auth: state.auth })

export default connect(mapStateToProps, actions)(withRouter(SurveyFormReview))
