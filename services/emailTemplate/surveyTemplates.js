const keys = require("../../config/keys")

const escape = text => String(text || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")

const button = (href, label, bg, color) => `
    <a href="${href}" style="display:inline-block;min-width:120px;padding:14px 24px;margin:6px;border-radius:999px;background:${bg};color:${color};font-weight:700;font-size:16px;text-decoration:none;">${label}</a>`

module.exports = survey => {
    const base = (keys.redirectDomain || "/").replace(/\/?$/, "/")
    const link = choice => `${base}api/surveys/${survey.id}/${choice}`

    return `<!DOCTYPE html>
<html>
  <body style="margin:0;padding:0;background:#f4f5fb;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f4f5fb;padding:32px 12px;">
      <tr><td align="center">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:520px;background:#ffffff;border-radius:16px;overflow:hidden;">
          <tr><td style="background:#4f46e5;padding:20px 28px;color:#ffffff;font-weight:800;font-size:18px;">Emaily</td></tr>
          <tr><td style="padding:32px 28px 8px;text-align:center;">
            <p style="margin:0 0 8px;color:#6b7280;font-size:14px;text-transform:uppercase;letter-spacing:.08em;">Quick question</p>
            <h1 style="margin:0 0 16px;color:#111827;font-size:22px;line-height:1.35;">${escape(survey.body)}</h1>
            <p style="margin:0 0 20px;color:#6b7280;font-size:15px;">One click is all it takes. Your answer goes straight to the sender.</p>
            ${button(link("yes"), "Yes", "#16a34a", "#ffffff")}
            ${button(link("no"), "No", "#f3f4f6", "#111827")}
          </td></tr>
          <tr><td style="padding:24px 28px 28px;text-align:center;color:#9ca3af;font-size:12px;">Sent with Emaily on behalf of the person who asked.</td></tr>
        </table>
      </td></tr>
    </table>
  </body>
</html>`
}
