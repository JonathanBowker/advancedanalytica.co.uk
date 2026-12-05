# Advanced Analytica

**Advanced Analytica is a Centre of Excellence for brand data management, helping businesses implement and optimise AI management through structured brand data, governance, and standards.**

This repository powers [advancedanalytica.co.uk](https://advancedanalytica.co.uk), providing tools, frameworks, and resources to help organisations make their brand meaning and identity machine-readable, discoverable, and actionable in AI systems.

## 🚀 What’s Inside?

- **Brando Schema**: An extension of Schema.org for representing brand meaning, associations, and governance as linked data.
- **Guides & Resources**: Documentation and best practices for structuring, managing, and governing brand data in the AI era.
- **Reference Implementations**: Sample data sets, templates, and code for building brand knowledge graphs and deploying brand-linked data.
- **Tools & Utilities**: Scripts for mapping, validating, and operationalising brand semantics.

## 🌐 Why Advanced Analytica?

As AI becomes central to business, structured brand data is essential for:
- Consistent brand governance and compliance (ISO 42001-ready)
- Discoverability and accurate brand representation in AI and digital platforms
- Seamless adaptation across markets and channels
- Enabling new, AI-driven brand experiences

## Commands

```sh
pnpm install
pnpm dev
pnpm build
```

## Contact enquiry email

The contact form sends enquiries through Amazon SES. Local delivery needs its
own email configuration, even when the form renders correctly.

Configure these settings in your local, ignored `.env` file:

- `AWS_SES_REGION`: the region containing the site's SES sender identity.
- `LEAD_EMAIL_FROM`: an email address covered by a verified SES identity.
- `LEAD_EMAIL_TO`: the inbox that should receive enquiries.
- `AWS_PROFILE`: an authenticated AWS profile with permission to send via SES.

The server uses the [AWS SDK credential provider chain](https://docs.aws.amazon.com/sdk-for-javascript/v3/developer-guide/setting-credentials-node.html)
when explicit credentials are absent. Deployments can instead supply both
`AWS_ACCESS_KEY_ID` and `AWS_SECRET_ACCESS_KEY`, plus `AWS_SESSION_TOKEN` when
using temporary credentials. A partial access-key pair is rejected.

SES requires a [verified sender identity](https://docs.aws.amazon.com/ses/latest/dg/verify-addresses-and-domains.html).
Accounts in the SES sandbox also require a verified recipient. Restart the
development server after changing the configuration.

The form reports an error if email delivery fails. It only shows success after
SES accepts the message.

## Deployment (DigitalOcean)

- Build command: `pnpm build`
- Output directory: `dist/`

## Supabase Auth Email

The production auth flow uses Supabase callback URLs on this site:

- magic link -> `/auth/callback?next=/portal`
- reset password -> `/auth/callback?next=/auth/reset`

The recommended production email setup is documented in:

- [docs/supabase-auth-email-deliverability.md](./docs/supabase-auth-email-deliverability.md)

Checked-in Supabase email templates:

- [magic link email](./docs/templates/applications/supabase-magic-link-email.html)
- [reset password email](./docs/templates/applications/supabase-reset-password-email.html)

## Analytics

Google Analytics is consent-gated and only loads when `PUBLIC_GA_MEASUREMENT_ID`
is set to a GA4 measurement ID such as `G-XXXXXXXXXX`.

### GA4 Reporting

The repo includes a local GA4 Data API report command:

```sh
pnpm ga:report
```

Set these values in `.env` or `.env.local`:

```sh
GA4_PROPERTY_ID=123456789
GOOGLE_APPLICATION_CREDENTIALS=/absolute/path/to/google-service-account.json
```

The app also expects browser-safe public variables for client-side features:

```sh
PUBLIC_SITE_URL=https://advancedanalytica.co.uk
PUBLIC_SUPABASE_URL=...
PUBLIC_SUPABASE_ANON_KEY=...
PUBLIC_GA_MEASUREMENT_ID=G-XXXXXXXXXX
PUBLIC_TURNSTILE_SITE_KEY=...
```

If you already have `SUPABASE_URL` and `SUPABASE_ANON_KEY` in `.env`, this repo now aliases them into the required `PUBLIC_SUPABASE_*` names automatically.

The Google service account email must have at least Viewer access to the GA4
property, and the Google Analytics Data API must be enabled in the linked Google
Cloud project.

The report writes local, ignored output to:

```text
.reports/ga4/latest.json
.reports/ga4/latest.md
```

Useful options:

```sh
pnpm ga:report -- --start=7daysAgo --end=today
pnpm ga:report -- --property=123456789 --start=2026-04-01 --end=2026-04-20
```

**Learn more or join the community at [advancedanalytica.co.uk](https://advancedanalytica.co.uk).**
