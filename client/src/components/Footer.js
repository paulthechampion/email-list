import React from "react"
import { Logo } from "./Header"

export default function Footer() {
    return (
        <footer className="footer">
            <div className="container footer-inner">
                <Logo />
                <p className="muted">One-question email surveys with one-click answers.</p>
                <span className="muted">© {new Date().getFullYear()} Emaily</span>
            </div>
        </footer>
    )
}
