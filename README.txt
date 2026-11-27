MathSheet website (Sheetwise Engineering LLC) - https://sheetwise.github.io
=========================================================================

Plain HTML + style.css + js/site.js + images/. Hosted on GitHub Pages (public repository sheetwise/sheetwise.github.io).
NEVER put MathSheet program files, code, version zips, keys or passwords in this folder.

The pages are made by ../mathsheet-website-tools/build-site.js (node build-site.js) - edit the text there, not in the .html files.
That tools folder is NOT uploaded. check-site.js there tests every page (desktop + phone).

2026-11-27 (MathSheet v1.42): NO SHOP. Lemon Squeezy is winding down and turned the store down. MathSheet is free for the first
year; users e-mail their computer code to support@mathsheet.net and David makes the key with the Key Maker. The pages say so
(Download page section #key, Pricing, Support, Privacy = agreement 2.2 section 11, Terms = agreement 2.2). downloads/ holds
MathSheet-free-license-key.pdf (made by ../mathsheet-website-tools/license-key/make-license-pdf.js). The "Get your free license key"
buttons go to download.html#key and switch on together with the Download buttons. build-site.js SIGNED = false: the Download and
Support pages say the installer is not signed yet (More info > Run anyway, check the checksum); set true for a signed release.
Going live = js/site.js SHOP.downloadUrl (GitHub Release asset), version, installer, sha256. The older notes below about Lemon
Squeezy, checkoutUrl and the launch list moving there no longer apply.

SWITCHING ON SALES (before 2026-11-27) - only one file to change: js/site.js, the SHOP block at the top
  checkoutUrl : the Lemon Squeezy checkout link for MathSheet ("" = Buy buttons say "coming soon")
  downloadUrl : the link to the signed installer ("" = Download buttons say "coming soon")
Then upload js/site.js again. No page needs changing.
Once checkoutUrl is filled in, the "coming soon" strip, the launch-news box and the "Get the launch news" button go away by themselves.

COMING SOON (2026-11-13) - the same file, js/site.js, NEWS block at the top
  NEWS.formUrl            : "" = the launch-news box shows an "E-mail us" link. Once e-mail sign-ups work in Lemon Squeezy, put
                            https://sheetwiseeng.lemonsqueezy.com/email-subscribe/external  -> the box becomes a sign-up form
                            (sign-ups land in Lemon Squeezy > Email > Subscribers).
  LIVE since 2026-11-13 (commit 577a65f) with the "E-mail us" fallback; Lemon Squeezy e-mail lists need the store ACTIVATED first
  (free plan: 500 subscribers, 5,000 sends a month).
  TERMS PAGE ON GITHUB = agreement 2.1 text (David kept it). build-site.js now makes terms.html from agreement 2.2, which drops
  the renewal e-mail promise that Pricing / Home still make - fix those texts before uploading a rebuilt terms.html.
  privacy.html#news describes the list. No visitor counter (David skipped it 2026-11-13); adding one later means a
  privacy.html change too.

Price on the pages: $99 one-time (build-site.js PRICE). Version shown: 1.35 (build-site.js VERSION and site.js).
Support e-mail: sheetwiseengllc@gmail.com. Refunds: 30 days.

Pictures in images/ are real screenshots of MathSheet v1.35 example sheets; calc-*.png (2026-11-13) were made by LibreOffice Calc
from a workbook MathSheet saved (make: ../mathsheet-website-tools/demo-videos make-xl-book.js + lo-xlpics.py / loshot.ps1 -Mode formulas).

Upload to GitHub: https://github.com/sheetwise/sheetwise.github.io/upload -> Ctrl+A in this folder -> drag -> Commit changes.
Old pictures no longer used on GitHub (delete them there if you like): images/bode-plots.png, symbolic-answers.png, x-y-plots.png.

DEMO VIDEOS (2026-11-13) - videos/*.mp4 (1080x1080, H.264, no sound, about 20 s, 2-2.5 MB) + .jpg posters, recorded from MathSheet v1.39.
  Home page section #demos (build-site.js CLIPS list + .clips rules at the end of style.css); preload="none", so the page stays light.
  Clip 5 shows LibreOffice Calc (free for commercial use), NOT the Excel on this PC (2007 Home and Student = non-commercial use).
  Post texts for LinkedIn / Reddit: ../mathsheet-website-tools/POSTS_demo-videos.md. Recording scripts: ../mathsheet-website-tools/demo-videos.
  LIVE since 2026-11-13 (commit e736b71: index.html, style.css, videos/ only). Do NOT upload terms.html from a fresh build (see COMING SOON above).

GOOGLE SEARCH CONSOLE (2026-11-13): property https://sheetwise.github.io/ owned by sheetwiseengllc@gmail.com, verified by the
<meta name="google-site-verification"> tag that build-site.js puts in every page head - never remove it. sitemap.xml submitted,
home page indexing requested.
BING WEBMASTER TOOLS (2026-11-13): same site, signed in with Google as sheetwiseengllc@gmail.com, verified by the
<meta name="msvalidate.01"> tag (also from build-site.js - never remove it); sitemap.xml submitted. VERSION in build-site.js = shown version (1.41) - change it with each release.

OWN DOMAIN (2026-11-13): https://mathsheet.net (Cloudflare Registrar, account sheetwiseengllc@gmail.com, registrant Sheetwise
Engineering LLC, auto-renews $11.86/yr, expires 2027-11-13). Cloudflare DNS: A @ -> 185.199.108/109/110/111.153 and CNAME www ->
sheetwise.github.io, all "DNS only" (grey cloud - GitHub Pages makes the HTTPS certificate). Repo file CNAME = mathsheet.net;
GitHub redirects sheetwise.github.io -> mathsheet.net. build-site.js SITE = https://mathsheet.net. terms.html head moved to
mathsheet.net, its agreement text (2.1) still names sheetwise.github.io (redirects - change with the next agreement version).
E-MAIL: Cloudflare Email Routing, catch-all *@mathsheet.net -> sheetwiseengllc@gmail.com (receive only).
Search Console + Bing: property https://mathsheet.net/ verified (2nd google-site-verification tag LnjxHHHo0...), sitemap submitted.
Old github.io properties kept (verified) - leave them.

CONTACT FORM (2026-11-14, commit 71e495e): support.html#contact posts to Web3Forms (free, 250/month), which e-mails each
message to sheetwiseengllc@gmail.com (reply-to = the visitor). Form "mathsheet.net contact" in the Web3Forms account of that
Gmail; access key in js/site.js CONTACT.key (not secret; "" = the page shows the e-mail address instead). Privacy page
section #messages names Web3Forms. Shown address everywhere is now support@mathsheet.net (forwards to the Gmail),
except terms.html (agreement 2.1 text, change with the next agreement).

VISIT COUNTER (2026-11-14, commit 3ac74c8): Cloudflare Web Analytics (Cloudflare > Web analytics > mathsheet.net), JS snippet mode
(site is DNS-only, not proxied), beacon script tag in every page (build-site.js; added by hand to terms.html). No cookies; privacy
"This website" says so. check-site.js ignores the beacon's errors when testing local files.
GOOGLE (2026-11-14): Google had picked sheetwise.github.io as canonical for mathsheet.net -> indexing re-requested + Change of address
sheetwise.github.io -> mathsheet.net started in Search Console (keep the github.io redirect and both properties for 180 days+).

LAUNCH NEWS BOX (2026-11-14, commit dbf83cb): the "Be first to try it" box on the home page now works without the shop.
Sign-ups go through Web3Forms (same key as the contact form) to the Gmail, subject "MathSheet launch news: new sign-up".
Those e-mails ARE the launch list - keep them (a Gmail label/filter helps). When Lemon Squeezy e-mail sign-ups work,
set NEWS.formUrl in js/site.js (the form then posts there) and move the list over; privacy.html#news says so already.
