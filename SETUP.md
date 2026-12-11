# Mama Budget: real daily push notifications (about 15 minutes, free)

Your data stays on your phone. GitHub only hosts the app and sends one daily "ping"; the reminder text is made on your phone from your own numbers.

## 1. Make a free GitHub account and a repository
1. Sign up at github.com, then tap **New repository**.
2. Name it `mama-budget`, choose **Public**, tap **Create repository**.

## 2. Upload the files
1. In the repository tap **Add file → Upload files** and drop in everything from this folder: `index.html`, `manifest.webmanifest`, `sw.js`, the three `icon-*.png`, `send-push.js`, `package.json`. Tap **Commit changes**.
2. Hidden folders often do not upload, so add the schedule by hand: **Add file → Create new file**, type the name `.github/workflows/daily-push.yml`, paste the contents of that file from this folder, and commit.
(Do not upload `YOUR-SECRETS.txt`.)

## 3. Turn on hosting
**Settings → Pages → Build and deployment → Deploy from a branch → main / (root) → Save.**
After a minute your app is at `https://YOURNAME.github.io/mama-budget/`.

## 4. Add your keys
**Settings → Secrets and variables → Actions → New repository secret.** Make three secrets using the values in `YOUR-SECRETS.txt`: `VAPID_PUBLIC`, `VAPID_PRIVATE`, `VAPID_EMAIL`.

## 5. Install and turn on notifications on your phone
1. Open your app address in **Safari (iPhone)** or **Chrome (Android)**, then **Add to Home Screen**.
2. Open the app **from the new home-screen icon** (important on iPhone; needs iOS 16.4 or newer).
3. Scroll to **Daily push reminder**, tap **Turn on notifications**, tap **Allow**.
4. Tap **Copy code**, then in GitHub add one more secret named `PUSH_SUBSCRIPTION` and paste the code.
5. Tap **Test now** in the app to see a notification right away.

## 6. Check the daily send
In GitHub open **Actions → Daily push → Run workflow**. Your phone should buzz. After that it sends every day at **9:00 AM Brunei time**.

## Good to know
- **Change the time:** edit `cron: "0 1 * * *"` in the workflow. It is in UTC, so Brunei = UTC + 8 (1 = 9 AM, 12 = 8 PM). GitHub can be a few minutes late.
- If you delete and reinstall the app, tap **Turn on notifications** again and replace the `PUSH_SUBSCRIPTION` secret with the new code.
- GitHub pauses schedules after 60 days with no repository activity. If reminders stop, open Actions and re-enable the workflow.
- This is a new copy of the app, so it does not contain the entries from the claude.ai link. Start fresh here.
