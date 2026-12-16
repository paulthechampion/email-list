const formFields = [
    { label: "Survey title", name: "title", hint: "Only you see this, on your dashboard.", placeholder: "Q3 customer check-in", noValueError: "Give your survey a title" },
    { label: "Email subject", name: "subject", hint: "What recipients see in their inbox.", placeholder: "Quick question about your order", noValueError: "Add a subject line" },
    { label: "Your question", name: "body", multiline: true, hint: "Ask something that can be answered Yes or No.", placeholder: "Would you order from us again?", noValueError: "Write the question you want answered" },
    { label: "Recipients", name: "recipients", multiline: true, hint: "Separate email addresses with commas.", placeholder: "ada@example.com, tunde@example.com", noValueError: "Add at least one email address" }
]

export default formFields
