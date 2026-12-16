import React, { useState } from "react"
import { connect } from "react-redux"
import { Link, NavLink } from "react-router-dom"
import Payment from "./Payment"
import Icon from "./Icon"

export function Logo() {
    return (
        <span className="logo">
            <span className="logo-mark"><Icon name="send" size={16} /></span>
            Emaily
        </span>
    )
}

function Header({ auth }) {
    const [open, setOpen] = useState(false)
    const initial = auth && (auth.name || auth.email || "U").trim().charAt(0).toUpperCase()

    return (
        <header className="header">
            <div className="container header-inner">
                <Link to={auth ? "/surveys" : "/"} className="logo-link" aria-label="Emaily home"><Logo /></Link>

                {auth === false && (
                    <nav className="header-links">
                        <a href="/#how">How it works</a>
                        <a href="/#pricing">Pricing</a>
                        <a href="/#faq">FAQ</a>
                    </nav>
                )}
                {auth && (
                    <nav className="header-links">
                        <NavLink exact to="/surveys" activeClassName="active">Dashboard</NavLink>
                        <NavLink exact to="/surveys/new" activeClassName="active">New survey</NavLink>
                    </nav>
                )}

                <div className="header-right">
                    {auth === false && (
                        <a href="/auth/google" className="btn btn-light btn-sm"><Icon name="google" size={18} /> Sign in with Google</a>
                    )}
                    {auth && (
                        <>
                            <span className={`credits ${auth.credits < 1 ? "credits-empty" : ""}`} title="Each survey uses 1 credit">
                                <Icon name="bolt" size={16} /> {auth.credits} {auth.credits === 1 ? "credit" : "credits"}
                            </span>
                            <Payment className="btn btn-primary btn-sm hide-sm" label="Add credits" />
                            <div className="account">
                                <button type="button" className="avatar" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Account menu">
                                    {auth.photo ? <img src={auth.photo} alt="" referrerPolicy="no-referrer" /> : initial}
                                </button>
                                {open && (
                                    <div className="menu" onMouseLeave={() => setOpen(false)}>
                                        {(auth.name || auth.email) && (
                                            <div className="menu-who">
                                                <strong>{auth.name || "Your account"}</strong>
                                                {auth.email && <span>{auth.email}</span>}
                                            </div>
                                        )}
                                        <Link to="/surveys" onClick={() => setOpen(false)}><Icon name="chart" size={18} /> Dashboard</Link>
                                        <Link to="/surveys/new" onClick={() => setOpen(false)}><Icon name="plus" size={18} /> New survey</Link>
                                        <Payment className="menu-btn" label={<><Icon name="card" size={18} /> Add 5 credits ($5)</>} />
                                        <a href="/auth/api/logout"><Icon name="logout" size={18} /> Sign out</a>
                                    </div>
                                )}
                            </div>
                        </>
                    )}
                </div>
            </div>
        </header>
    )
}

export default connect(({ auth }) => ({ auth }))(Header)
