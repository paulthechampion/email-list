import React, { useState } from "react"
import { reduxForm } from "redux-form"
import SurveyForm from "./SurveyForm"
import SurveyFormReview from "./SurveyFormReview"

// Two steps: write the survey, then review and send it
function SurveyNew() {
    const [reviewing, setReviewing] = useState(false)

    return (
        <main className="container dash">
            <div className="dash-head">
                <div>
                    <p className="eyebrow">New survey</p>
                    <h1 className="h1">{reviewing ? "Review and send" : "Write your survey"}</h1>
                </div>
                <ol className="stepper" aria-label="Progress">
                    <li className={reviewing ? "done" : "current"}><span>1</span> Write</li>
                    <li className={reviewing ? "current" : ""}><span>2</span> Review &amp; send</li>
                </ol>
            </div>
            {reviewing
                ? <SurveyFormReview onCancel={() => setReviewing(false)} />
                : <SurveyForm onSurveySubmit={() => { setReviewing(true); window.scrollTo(0, 0) }} />}
        </main>
    )
}

// Leaving this page clears the form, so the next survey starts empty
export default reduxForm({ form: "surveyForm" })(SurveyNew)
