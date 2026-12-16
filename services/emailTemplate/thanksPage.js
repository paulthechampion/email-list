// Page shown to a recipient after they click Yes or No in a survey email.
module.exports = choice => `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Thanks for your answer · Emaily</title>
  <style>
    body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #f4f5fb; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; color: #111827; padding: 24px; box-sizing: border-box; }
    .card { background: #fff; border-radius: 20px; padding: 48px 36px; max-width: 420px; text-align: center; box-shadow: 0 20px 60px rgba(17, 24, 39, .08); }
    .tick { width: 64px; height: 64px; border-radius: 50%; background: #eef2ff; color: #4f46e5; display: grid; place-items: center; margin: 0 auto 20px; }
    h1 { font-size: 24px; margin: 0 0 10px; }
    p { color: #6b7280; margin: 0; line-height: 1.6; }
    .answer { display: inline-block; margin-top: 18px; padding: 6px 14px; border-radius: 999px; background: ${choice === "yes" ? "#dcfce7; color: #166534" : "#f3f4f6; color: #374151"}; font-weight: 700; }
  </style>
</head>
<body>
  <div class="card">
    <div class="tick"><svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12 5 5 9-10"/></svg></div>
    <h1>Thanks for your answer!</h1>
    <p>Your response has been recorded. You can close this tab.</p>
    <span class="answer">You answered ${choice === "yes" ? "Yes" : "No"}</span>
  </div>
</body>
</html>`
