GENALPHA ROBOTICS — GOOGLE SHEETS FORM INTEGRATION

WHAT THIS CONNECTS
- index.html: newsletter form -> Subscribers tab
- about.html: contact form -> Website Enquiries tab
- schools.html: school enquiry form -> Website Enquiries tab

SPREADSHEET
https://docs.google.com/spreadsheets/d/1X8xtOT3JP255jAe4tqVA_aGh0GB_98hIiC7-dCWecMM/edit

SETUP
1. Open the spreadsheet and confirm you have Editor access.
2. Open Extensions > Apps Script.
3. Paste the contents of GoogleAppsScript.gs into the Apps Script editor.
4. Save. Select setupSheets from the function dropdown and Run once. Approve permissions.
5. Deploy > New deployment > select Web app.
6. Execute as: Me. Who has access: Anyone. Deploy and authorize if prompted.
7. Copy the Web app URL (ends in /exec).
8. Open script.js and replace PASTE_YOUR_DEPLOYED_APPS_SCRIPT_WEB_APP_URL_HERE with that URL.
9. Upload all website files together to your hosting provider. Keep the filenames and folder structure.

IMPORTANT
- The website uses fetch(..., mode: 'no-cors') because Apps Script ContentService does not provide ordinary browser CORS access. The browser cannot read the response, so the page can confirm that the request was sent but cannot prove the row was saved. Verify with a test submission in the spreadsheet.
- Anyone who obtains the public web-app URL can attempt to submit data. For a public production site, add server-side spam/rate limiting and stronger abuse controls.
- Keep the spreadsheet private. Only give access to people who need to manage enquiries. Add a privacy notice and appropriate consent before collecting children's personal information.
- This integration stores only the fields already present in your forms. It does not send email notifications.
