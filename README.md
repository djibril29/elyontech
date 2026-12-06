# ELYONTECH — site web

Site vitrine d'ELYONTECH (sécurité électronique, réseaux, téléphonie IP, tracking GPS, QHSE — Sénégal).

- `site/` : application Next.js (App Router, Tailwind v4)
- `Dossier_ELYONTECH_site_web.pdf` : cahier des charges

## Lancer en local

```bash
cd site
npm install
npm run dev -- -p 3456
```

## À compléter
- E-mail, adresse, horaires, réseaux sociaux et domaine dans `site/src/lib/site.ts`
- Envoi réel des demandes de devis (Resend ou SMTP) dans `site/src/app/contact/actions.ts`
- Mentions légales (RCCM, NINEA, hébergeur)
