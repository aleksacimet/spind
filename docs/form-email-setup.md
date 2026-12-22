# Form email: Azure setup

The contact and partner forms post to `/api/contact` (`api/src/functions/contact.js`), which sends each submission as an email through **Azure Communication Services Email**. These steps happen once in the Azure portal. Nothing in the code needs changing afterwards.

You need Contributor on the resource group the Static Web App is in. Use that same resource group for everything below.

## 1. Create the Email Communication Service

1. Portal: **Create a resource** and search for **Email Communication Services**. Click **Create**.
2. Resource group: the website's. Name, for example: `spind-email`. **Data location: Europe**, so form data stays in the EU.
3. **Review + create**, then **Create**.

If Azure says the `Microsoft.Communication` resource provider is not registered, someone with access to the subscription has to register it (Subscription, Resource providers, Microsoft.Communication, Register). It's a one-click job.

## 2. Add a sending domain

Open the new Email Communication Service, then **Provision domains**:

- **Quick start: Azure managed domain** (1 click). The sender becomes something like `DoNotReply@xxxxxxxx.azurecomm.net`. No DNS needed. This is fine for emails that only go to our own team. Mark it as a safe sender in Outlook the first time.
- **Later: custom domain** (once the final domain is decided). Choose **Add domain, Custom domain** and enter for example `mail.<our-domain>`. Azure shows a TXT record, then SPF and two DKIM records. Whoever manages the domain's DNS adds them, and you click **Verify** for each. The sender can then be `noreply@mail.<our-domain>`.

Note the sender address. It goes into `MAIL_FROM`. You can see it under the domain, **MailFrom addresses**.

## 3. Create the Communication Service and connect the domain

1. **Create a resource**, search for **Communication Services**, then **Create**. Use the same resource group and **Data location: Europe**. Name, for example: `spind-comms`.
2. Open it, then **Email**, **Domains**, **Connect domain**. Pick the Email Communication Service and the domain from step 2.
3. Open **Settings**, **Keys** and copy the **Primary connection string**. It goes into `ACS_CONNECTION_STRING`. Treat it like a password: never paste it into chat, code or a file in the repo.

## 4. Give the website the settings

Static Web App, then **Settings**, **Environment variables**, environment **Production**. Add:

| Name | Value |
|---|---|
| `ACS_CONNECTION_STRING` | the connection string from step 3 |
| `MAIL_FROM` | the sender address from step 2 |
| `MAIL_TO` | who receives the forms, comma separated |

Click **Apply**. These settings are separate per environment. To test on a pull request's preview environment first, add them there too.

## 5. Deploy and test

Merge the `feature/form-email-backend` branch (or test its pull request's preview environment first). Then send the contact form and the partner form once each on the live site.

If a form shows its error message:

- **503**: a setting from step 4 is missing.
- **502**: Azure refused the email. Check the domain is connected (step 3.2) and `MAIL_FROM` matches it exactly. The function logs the reason without visitor data: Static Web App, **APIs**, or Application Insights if it's connected.
- **429**: more than 5 sends, or 20 attempts, from one IP in 10 minutes. This is on purpose.
- **400**: a check failed, see below.

## Spam checks

They need no extra Azure setting. Both forms go through them, in `api/src/lib/`:

- **Disposable addresses** (`email-check.js`): 10-minute email domains are rejected. The list, `disposable-domains.txt`, is open source (CC0) and refreshed on every deploy by `scripts/update-disposable-domains.mjs`; if that fails, the committed copy is used.
- **Email domain** (`email-check.js`): the domain must have a mail server in DNS. If DNS itself doesn't answer, the form is let through.
- **Form token** (`token.js`): the page gets a signed token when it loads and sends it back with the form. Forms without one, sent within 4 seconds, or reusing one are rejected. The signing key is derived from `ACS_CONNECTION_STRING`. The forms therefore need JavaScript.

Free providers such as Gmail or GMX are allowed. Tests: `cd api && node --test test/*.test.js`.

## Costs

The function is included in the Static Web App plan. Email costs about USD 0.00025 per message plus a tiny amount per MB, so practically nothing.
