import React from "react"

// Renders one labelled input for redux-form
export default function SurveyField({ input, label, hint, placeholder, multiline, meta: { error, touched } }) {
    const showError = touched && error
    const props = {
        ...input,
        id: input.name,
        placeholder,
        className: showError ? "invalid" : "",
        "aria-invalid": showError ? "true" : "false"
    }
    return (
        <div className="field">
            <label htmlFor={input.name}>{label}</label>
            {multiline ? <textarea rows={input.name === "recipients" ? 4 : 3} {...props} /> : <input type="text" {...props} />}
            {showError ? <span className="field-error">{error}</span> : <span className="field-hint">{hint}</span>}
        </div>
    )
}
