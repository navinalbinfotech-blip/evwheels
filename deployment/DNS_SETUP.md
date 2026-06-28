# EVWheelz DNS Setup

Domain: `evwheelz.in`

Support email: `support@evwheelz.in`

## Required web records

Point these records to the Hostinger VPS public IP.

| Type | Name | Value |
| --- | --- | --- |
| A | `@` | `<VPS_PUBLIC_IP>` |
| A | `www` | `<VPS_PUBLIC_IP>` |
| A | `staging` | `<VPS_PUBLIC_IP>` |

Add this later only if the API is split from the web app.

| Type | Name | Value |
| --- | --- | --- |
| A | `api` | `<VPS_PUBLIC_IP>` |

## Email records

Configure the MX, SPF, DKIM and DMARC records from the email provider that hosts `support@evwheelz.in`.

Do not guess these values. Copy them exactly from Hostinger Email, Google Workspace, Zoho Mail or the chosen mail provider.

## Recommended DMARC baseline

After SPF and DKIM pass, start with:

```text
v=DMARC1; p=none; rua=mailto:support@evwheelz.in
```

Move to `p=quarantine` or `p=reject` only after verifying legitimate email delivery.
