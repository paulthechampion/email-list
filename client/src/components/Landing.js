import React from "react"
import Icon from "./Icon"

const steps = [
    { icon: "edit", title: "Write one question", text: "Give your survey a title, a subject line and a single yes-or-no question." },
    { icon: "users", title: "Paste your list", text: "Add up to 500 email addresses, separated by commas. We check every one before sending." },
    { icon: "chart", title: "Watch answers arrive", text: "Recipients answer with one click. Yes and No counts update on your dashboard." }
]

const faqs = [
    { q: "Do recipients need an account?", a: "No. They get a normal email with a Yes and a No button. One click records their answer." },
    { q: "Can someone vote twice?", a: "No. Each address can answer each survey once, and repeat clicks are ignored." },
    { q: "How do credits work?", a: "Each survey you send uses 1 credit, however many people it goes to. $5 buys 5 credits and they never expire." },
    { q: "Is this real money?", a: "The demo runs in Stripe test mode. Use card 4242 4242 4242 4242, any future expiry date and any CVC." }
]

export default function Landing() {
    return (
        <main>
            <section className="hero">
                <div className="container hero-grid">
                    <div className="hero-copy">
                        <span className="pill"><Icon name="bolt" size={16} /> One question. One click. Real answers.</span>
                        <h1 className="display">Ask your customers anything, <span>right in their inbox.</span></h1>
                        <p className="lead">Emaily sends one-question surveys by email. People answer Yes or No with a single click, and you see the results live.</p>
                        <div className="hero-actions">
                            <a href="/auth/google" className="btn btn-primary btn-lg"><Icon name="google" size={20} /> Start with Google</a>
                            <a href="#how" className="btn btn-ghost btn-lg">See how it works</a>
                        </div>
                        <p className="hero-note"><Icon name="shield" size={16} /> No password to remember. Sign in with your Google account.</p>
                    </div>

                    <div className="hero-visual" aria-hidden="true">
                        <div className="mock-email">
                            <div className="mock-bar"><span /><span /><span /></div>
                            <div className="mock-from">
                                <span className="mock-avatar"><Icon name="send" size={14} /></span>
                                <div><strong>Acme Coffee</strong><small>Quick question about your order</small></div>
                            </div>
                            <p className="mock-q">Would you order from us again?</p>
                            <div className="mock-buttons"><span className="mock-yes">Yes</span><span className="mock-no">No</span></div>
                        </div>
                        <div className="mock-stats">
                            <div className="mock-stats-head"><strong>Results</strong><small>Live</small></div>
                            <div className="mock-row"><span>Yes</span><div className="bar"><i style={{ width: "78%" }} /></div><b>78%</b></div>
                            <div className="mock-row"><span>No</span><div className="bar bar-muted"><i style={{ width: "22%" }} /></div><b>22%</b></div>
                            <small className="muted">412 of 860 people answered</small>
                        </div>
                    </div>
                </div>
            </section>

            <section className="section" id="how">
                <div className="container">
                    <p className="eyebrow">How it works</p>
                    <h2 className="h2">Feedback in three steps</h2>
                    <div className="steps">
                        {steps.map((s, i) => (
                            <div className="step-card" key={s.title}>
                                <div className="step-top"><span className="step-icon"><Icon name={s.icon} size={22} /></span><span className="step-num">0{i + 1}</span></div>
                                <h3>{s.title}</h3>
                                <p className="muted">{s.text}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="section section-soft" id="pricing">
                <div className="container pricing">
                    <div>
                        <p className="eyebrow">Pricing</p>
                        <h2 className="h2">Simple credits. No subscription.</h2>
                        <p className="muted lead-sm">Pay only for the surveys you send. One credit sends one survey to your whole list.</p>
                        <ul className="checks">
                            <li><Icon name="check" size={18} /> Up to 500 recipients per survey</li>
                            <li><Icon name="check" size={18} /> Live Yes / No results</li>
                            <li><Icon name="check" size={18} /> Duplicate votes blocked automatically</li>
                            <li><Icon name="check" size={18} /> Credits never expire</li>
                        </ul>
                    </div>
                    <div className="price-card">
                        <span className="pill pill-dark">Starter pack</span>
                        <div className="price"><span>$5</span><small>/ 5 credits</small></div>
                        <p className="muted">That is $1 per survey, whatever the size of your list.</p>
                        <a href="/auth/google" className="btn btn-primary btn-block btn-lg">Get started</a>
                        <small className="muted center">Secure payments by Stripe</small>
                    </div>
                </div>
            </section>

            <section className="section" id="faq">
                <div className="container narrow">
                    <p className="eyebrow center">FAQ</p>
                    <h2 className="h2 center">Questions, answered</h2>
                    <div className="faq">
                        {faqs.map(f => (
                            <details key={f.q}>
                                <summary>{f.q}<Icon name="plus" size={20} /></summary>
                                <p>{f.a}</p>
                            </details>
                        ))}
                    </div>
                </div>
            </section>

            <section className="section">
                <div className="container">
                    <div className="cta">
                        <div>
                            <h2 className="h2">Send your first survey in two minutes.</h2>
                            <p>Sign in with Google, add credits and paste your list.</p>
                        </div>
                        <a href="/auth/google" className="btn btn-white btn-lg"><Icon name="google" size={20} /> Start with Google</a>
                    </div>
                </div>
            </section>
        </main>
    )
}
