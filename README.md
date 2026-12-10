# expert-medico-website

New custom-coded expertmedico.com. Next.js 16.5.1 static export, EduPlus site pattern. See ../PLAN.md and Anas's decisions of 10 Dec 2026.

    npm install
    npm run lint && npm run typecheck
    npm run build          # static site in out/ (includes .htaccess)
    ./scripts/package.sh   # Hostinger zip in ../release/, files at the top level, no root folder

Key settings (all in src/lib/site.ts):
- LITECHAT_CHANNEL_ID = 2 (Expert Medico channel, teal) on odoo.soderp.com.
- Lead forms post to the shared endpoint with product "expertmedico" only when NEXT_PUBLIC_LEADS_ENABLED=true.
  Default is OFF (preview mode: forms validate and show success, send nothing). Demo logins come from the endpoint response only.
- GSC_VERIFICATION / NEXT_PUBLIC_GSC_VERIFICATION: Search Console tag placeholder. No analytics.
- COUNTRIES: India, Qatar, UAE (India first), shown as flag + country name. No street addresses (Anas, 10 Dec 2026).
- Preview: pushing to main deploys a noindex GitHub Pages preview at https://soddeveloper.github.io/expert-medico-website/ (workflow .github/workflows/pages.yml, leads off).

Copy lives in src/content/en.ts; pages are in the src/app/(en) route group, so another language can be added as a sibling route group.
Legal pages (privacy, terms, cookies) approved as they are by Anas on 10 Dec 2026.
