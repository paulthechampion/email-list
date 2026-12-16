import React from "react"
import { reduxForm, Field } from "redux-form"
import { Link } from "react-router-dom"
import { connect } from "react-redux"
import SurveyField from "./SurveyField"
import EmailPreview from "./EmailPreview"
import Payment from "../Payment"
import Icon from "../Icon"
import validateEmails, { splitEmails } from "../../utils/validateEmails"
import formFields from "./formFields"

function SurveyForm({ handleSubmit, onSurveySubmit, auth, values }) {
    const noCredits = auth && auth.credits < 1
    const count = splitEmails(values && values.recipients).length

    return (
        <div className="compose">
            <form className="card form-card" onSubmit={handleSubmit(onSurveySubmit)} noValidate>
                {formFields.map(f => (
                    <Field key={f.name} component={SurveyField} {...f} />
                ))}
                {count > 0 && <p className="count-pill"><Icon name="users" size={16} /> {count} {count === 1 ? "recipient" : "recipients"}</p>}

                {noCredits && (
                    <div className="banner banner-inline">
                        <Icon name="bolt" size={20} />
                        <div><strong>You need 1 credit to send.</strong> Test card: 4242 4242 4242 4242, any future date, any CVC.</div>
                        <Payment className="btn btn-dark btn-sm" label="Add credits" />
                    </div>
                )}

                <div className="form-actions">
                    <Link to="/surveys" className="btn btn-ghost">Cancel</Link>
                    <button type="submit" className="btn btn-primary" disabled={noCredits}>
                        Review <Icon name="arrow" size={18} />
                    </button>
                </div>
            </form>
            <EmailPreview values={values} />
        </div>
    )
}

function validate(values) {
    const errors = {}
    errors.recipients = validateEmails(values.recipients || "")
    formFields.forEach(({ name, noValueError }) => {
        if (!values[name] || !String(values[name]).trim()) errors[name] = noValueError
    })
    return errors
}

const mapStateToProps = ({ auth, form }) => ({
    auth,
    values: form.surveyForm ? form.surveyForm.values : {}
})

export default reduxForm({
    validate,
    form: "surveyForm",
    destroyOnUnmount: false
})(connect(mapStateToProps)(SurveyForm))
