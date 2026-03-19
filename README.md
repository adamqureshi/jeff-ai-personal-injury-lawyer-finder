# JEFF AI - Personal Injury Lawyer Finder

A simple grayscale landing page for testing a New Jersey personal injury lawyer lead-gen offer on GitHub Pages.

## Recommended repo name

`jeff-ai-personal-injury-lawyer-finder`

## Files included

- `index.html` - main landing page
- `thanks.html` - simple thank-you page
- `styles.css` - grayscale responsive styles
- `script.js` - light form setup helper
- `keyword-plan.md` - SEO direction for the next build steps
- `assets/favicon.svg` - simple favicon
- `assets/og-card.png` - social preview image

## Fastest way to make the form live on GitHub Pages

This version uses a static form pattern so you can launch quickly.

### Option 1: Fastest
Use FormSubmit.

1. Open `index.html`
2. Find this line:

```html
<form action="https://formsubmit.co/replace@jeffai.com" method="POST">
```

3. Replace `replace@jeffai.com` with the email address where you want leads sent
4. Deploy the site
5. Verify your email the first time FormSubmit asks you to

### Option 2: Use Formspree later
Swap the form action with your Formspree endpoint and keep the rest of the layout.

## Quick GitHub Pages deploy

1. Create the repo
2. Upload all files from this folder
3. In GitHub, go to **Settings > Pages**
4. Set the source to your main branch
5. Save

## Before spending money on traffic

- Make sure the form sends to a real inbox
- Add a privacy policy page
- Add a clear thank-you flow
- Have NJ lawyer-advertising language reviewed if you will be charging participating firms

## Best next steps after this MVP

1. Add city landing pages
2. Add accident-type pages
3. Move the form to Vercel + Resend or another backend
4. Add lead routing logic for participating lawyers
5. Add analytics and call tracking
