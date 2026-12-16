import React from "react"
import StripeCheckout from "react-stripe-checkout"
import { connect } from "react-redux"
import * as actions from "../actions"

// Stripe Checkout: $5 buys 5 survey credits
function Payment({ handleToken, className = "btn btn-primary", label = "Add credits" }) {
    return (
        <StripeCheckout
            name="Emaily"
            description="5 survey credits"
            amount={500}
            panelLabel="Pay"
            token={token => handleToken(token)}
            stripeKey={process.env.REACT_APP_STRIPE_KEY}
        >
            <button type="button" className={className}>{label}</button>
        </StripeCheckout>
    )
}

export default connect(null, actions)(Payment)
