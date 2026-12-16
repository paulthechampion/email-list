import React from "react"
import Icon from "../Icon"

// A visual preview of the email recipients will get
export default function EmailPreview({ values = {} }) {
    return (
        <div className="preview">
            <div className="preview-label">Inbox preview</div>
            <div className="mock-email preview-email">
                <div className="mock-bar"><span /><span /><span /></div>
                <div className="mock-from">
                    <span className="mock-avatar"><Icon name="send" size={14} /></span>
                    <div>
                        <strong>Emaily</strong>
                        <small>{values.subject || "Your subject line"}</small>
                    </div>
                </div>
                <p className="preview-kicker">Quick question</p>
                <p className="mock-q">{values.body || "Your question will appear here."}</p>
                <div className="mock-buttons"><span className="mock-yes">Yes</span><span className="mock-no">No</span></div>
            </div>
        </div>
    )
}
