# Gmail setup for invoice test email

The invoice test function uses the Gmail API to send a PDF from `adminatlandd2023@gmail.com`. Its OAuth client secret and refresh token belong in Firebase Secret Manager, never in this repository or chat.

1. In the **Vidyunnati** Google Cloud project, open **Google Auth Platform > Clients**. Create a **Desktop app** OAuth client. If the Google Auth Platform is not configured yet, finish its branding/audience setup first. This app is solely for the admin sender account. Use a production audience configuration for a durable refresh token; Google may expire tokens for external apps left in Testing mode.
2. Download the client JSON to a local folder outside the repository. Share only its **local path** with the developer, not its contents.
3. From the repository root, run `node functions/tools/authorize-gmail.mjs "C:\path\to\desktop-client.json"`. Open the URL it prints in your own browser, sign in as `adminatlandd2023@gmail.com`, and grant the Gmail **send** permission. The helper checks the account identity and pipes the resulting configuration directly into Firebase Secret Manager.
4. Redeploy `sendInvoiceTestEmail` so it binds to the new secret version. Then in **Admin > Invoice test**, generate a new PDF and send it to an address you control. Confirm the attachment in the inbox. “Accepted by Gmail” alone does not prove inbox delivery.

The helper never writes the refresh token to disk. The downloaded OAuth client JSON still contains a client secret; keep it private.

References: [Google Workspace credentials](https://developers.google.com/workspace/guides/create-credentials), [Desktop OAuth](https://developers.google.com/identity/protocols/oauth2/native-app), [Gmail send scope](https://developers.google.com/workspace/gmail/api/auth/scopes), [Firebase function secrets](https://firebase.google.com/docs/functions/config-env).
