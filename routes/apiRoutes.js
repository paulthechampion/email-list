const _ = require("lodash")
const { Path } = require("path-parser")
const { URL } = require("url")
const express = require("express")
const app = express()
const keys = require("../config/keys")
const stripe = require("stripe")(keys.stripeSecretKey)
const requireLogin = require("../middlewares/requireLogin")
const requireCredits = require("../middlewares/reuireCredits")
const Survey = require("../models/Survey")
const Mailer = require("../services/Mailer")
const surveyTemplate = require("../services/emailTemplate/surveyTemplates")
const thanksPage = require("../services/emailTemplate/thanksPage")

const EMAIL_RE = /^[^\s@,]+@[^\s@,]+\.[^\s@,]+$/
const MAX_RECIPIENTS = 500

app.post("/stripe", requireLogin, async (req, res) => {
    try {
        await stripe.charges.create({
            amount: 500,
            currency: "usd",
            description: "$5 for 5 credits",
            source: req.body.id
        })
        req.user.credits += 5
        const user = await req.user.save()
        res.send(user)
    } catch (err) {
        console.error(err.message)
        res.status(402).send({ error: "The payment did not go through. No money was taken." })
    }
})

// List the user's surveys, newest first, without the full recipient list
app.get("/surveys", requireLogin, async (req, res) => {
    const surveys = await Survey.find({ _user: req.user.id }).sort({ dateSent: -1 }).lean()
    res.send(surveys.map(s => {
        const recipientCount = (s.recipients || []).length
        delete s.recipients
        return { ...s, recipientCount }
    }))
})

app.post("/surveys", requireLogin, requireCredits, async (req, res) => {
    const { title, subject, body } = req.body
    const recipients = _.uniq(String(req.body.recipients || "")
        .split(",")
        .map(email => email.trim().toLowerCase())
        .filter(Boolean))

    if (!title || !subject || !body) {
        return res.status(422).send({ error: "Title, subject and question are all required." })
    }
    if (!recipients.length || recipients.some(email => !EMAIL_RE.test(email))) {
        return res.status(422).send({ error: "Check the recipient list: every entry must be a valid email." })
    }
    if (recipients.length > MAX_RECIPIENTS) {
        return res.status(422).send({ error: `You can send to at most ${MAX_RECIPIENTS} people per survey.` })
    }

    const survey = new Survey({
        title: String(title).slice(0, 120),
        subject: String(subject).slice(0, 160),
        body: String(body).slice(0, 2000),
        recipients: recipients.map(email => ({ email })),
        _user: req.user.id,
        dateSent: Date.now()
    })

    try {
        const mailer = new Mailer(survey, surveyTemplate(survey))
        await mailer.send()
        await survey.save()
        req.user.credits -= 1
        const user = await req.user.save()
        res.send(user)
    } catch (err) {
        console.error(err)
        res.status(422).send({ error: "We could not send that survey. Your credit was not used." })
    }
})

// SendGrid click-tracking webhook: records one vote per recipient per survey
app.post("/surveys/webhooks", (req, res) => {
    const p = new Path("/api/surveys/:surveyId/:choice")

    _.chain(Array.isArray(req.body) ? req.body : [])
        .map(({ email, url }) => {
            if (!url) return undefined
            let match
            try {
                match = p.test(new URL(url).pathname)
            } catch (err) {
                return undefined
            }
            if (match && (match.choice === "yes" || match.choice === "no")) {
                return { email, surveyId: match.surveyId, choice: match.choice }
            }
            return undefined
        })
        .compact()
        .uniqBy(({ email, surveyId }) => `${email}:${surveyId}`)
        .each(({ surveyId, email, choice }) => {
            Survey.updateOne(
                {
                    _id: surveyId,
                    recipients: { $elemMatch: { email: email, responded: false } }
                },
                {
                    $inc: { [choice]: 1 },
                    $set: { "recipients.$.responded": true },
                    lastResponded: Date.now()
                }
            ).exec().catch(err => console.error(err.message))
        })
        .value()

    res.send({})
})

// Where recipients land after clicking Yes or No in the email
app.get("/surveys/:surveyId/:choice", (req, res) => {
    res.send(thanksPage(req.params.choice === "no" ? "no" : "yes"))
})

module.exports = app
