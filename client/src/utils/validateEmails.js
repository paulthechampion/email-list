const re = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)+$/

export const splitEmails = (emails = "") => String(emails || "")
    .split(",")
    .map(email => email.trim())
    .filter(Boolean)

export default function validateEmails(emails) {
    const invalidEmails = splitEmails(emails).filter(email => !re.test(email))

    if (invalidEmails.length) {
        return `Check ${invalidEmails.length === 1 ? "this address" : "these addresses"}: ${invalidEmails.join(", ")}`
    }
    return undefined
}
