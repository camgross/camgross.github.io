# Contact form handler (Google Apps Script)

The Contact page's form posts to a small Google Apps Script web app, which
emails each message to cam@camgross.com with Reply-To set to the sender.

## Set it up (about 5 minutes)

1. Sign in to Google as the account that should send the mail, and open
   https://script.google.com. Click **New project**.
2. Delete the sample code, paste in everything from `Code.gs`, and click **Save**.
   Name the project something like "GTM contact form".
3. Optional check: pick `testSend` in the function menu and click **Run**.
   Google asks you to allow the script to send email as you. A test mail
   should arrive at cam@camgross.com.
4. Click **Deploy > New deployment**, choose the type **Web app**, and set:
   - Execute as: **Me**
   - Who has access: **Anyone**
5. Click **Deploy** and copy the **Web app URL** (it ends in `/exec`).
6. Put that URL in `_config.yml` as `contact_form_endpoint`. The form appears
   on the Contact page on the next build.

If you edit the script later, use **Deploy > Manage deployments > Edit >
New version** so the same URL keeps working.

If your Google Workspace blocks "Anyone" access for web apps, an admin can
allow it in the Admin console (Apps Script settings).
