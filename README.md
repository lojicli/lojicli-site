# Lojicli site

Static site for Lojicli Pty Ltd, served at lojicli.com from GitHub Pages. Plain HTML and one small stylesheet, no build step. Originally a rebuild of a GoDaddy Airo template (see _archive/); restyled in December 2026 to the "Board paper" direction.

- index.html, delivery.html, solutions.html (Products), about.html, contact.html: the pages. delivery.html lists the director's delivery work since 2005 by engagement type, as client and outcome
- privacy.html and terms.html: the Privacy Policy and Terms of Use
- fonts/: self-hosted Space Grotesk and Inter (no Google Fonts requests)
- site.css: the whole stylesheet (about 11 KB), built from the brand tokens
- site.js: mobile menu and the enquiry form
- favicon.ico, brand/lojicli-favicon.svg, brand/lojicli-app-icon.svg and brand/png/lojicli-app-icon-*.png: browser and home-screen icons (logo v0.2)
- brand/: the v0.2 logo (lojicli-logo-on-dark.svg is the header and footer logo on every page), the older v0.1 logo files, the home hero image (hero.webp), and the brand tokens (lojicli-brand-tokens.css and .json)
- _archive/: earlier versions and the GoDaddy capture (capture is git-ignored)
- CNAME: custom domain for GitHub Pages

## Brand

The site uses the v0.2 logo (10 December 2026) with the colours, type and voice of brand guidelines v0.1. The v0.2 logo kit is in the Lojicli OneDrive folder under logo/ and is the source: to update the logo, copy its files over the ones here with the same names. The site uses the "Board paper" style: Midnight bands carry identity (header, hero, principles, footer) with Mist text, Haze muted text, Rule borders and Signal buttons with Midnight text; white surfaces carry the evidence (delivery record, clients and outcomes) with Midnight text and Deep Teal links and buttons. Diamond is used only for the logo, small markers and the rule beside pull-outs. Signal is never used as text on white. Red is for form errors only. The `:root` block of site.css holds the tokens.

Page building blocks in site.css: `.dark` and `.paper` bands, `.hero`, `.split` (two-thirds and one-third), `.grid`, `.ledger` (client and outcome table that stacks on phones), `.aside` (pull-out with the Diamond rule), `.label`, `.card`, `.cta`.

## Enquiry form

The contact form posts to Web3Forms (https://web3forms.com), which emails each enquiry to the address set on the Web3Forms access key in site.js. If the request fails, the form asks the visitor to email enterprise@lojicli.com instead. The access key is public by design; it only allows sending to the configured address.
