# Vekst 🌱

Vanesporer med forbruksregistrering — små valg, store renter.

**Appen bor på:** https://joachimbye.github.io/vekst/

Implementert fra Claude Design-prototypen «Vekst - Prototype.dc.html»
(prosjektet «Vanesporer med forbruksregistrering»).

## Legg til på iPhone-hjemskjermen

1. Åpne https://joachimbye.github.io/vekst/ i Safari
2. Trykk **Del-knappen** (firkanten med pil opp)
3. Velg **«Legg til på Hjem-skjerm»**

Appen åpner da i fullskjerm som en vanlig app, virker offline, og har eget ikon.

## Hva appen gjør

- **Onboarding** — velg identiteter («en som leser …»), startvaner og fristelser.
- **Hjem** — huk av dagens vaner (hver er «en stemme» på den du vil bli, med ekte
  dag-for-dag-strekker), se dagens forbruk og dagens sparte fristelser.
- **Før inn (+)** — før et kjøp med talltastatur og kategori, eller før et «bevisst valg»:
  en fristelse du droppet, som bokføres som sparing.
- **Innsikt** — stemme-rutenett og brukt/spart-søyler for de siste 7 dagene (ekte data),
  og rentes rente-kurve: spartempoet ditt fremskrevet 1/5/10 år med 7 % avkastning.

## Konto og synkronisering

Innlogging og datalagring kjører på Supabase-prosjektet «Vekst» (EU-region).
Med konto synkes alt mellom enheter; uten konto lagres alt kun lokalt i nettleseren
(`localStorage`, nøkkel `vekst-v1`). Historikken føres per dag (`YYYY-MM-DD`).
Radnivåsikkerhet (RLS) gjør at hver bruker kun kan lese/skrive sin egen rad.
Nøkkelen i `index.html` er Supabase sin *publishable key* — den er laget for å være offentlig.

## Utvikling

- Kjør lokalt: `python -m http.server 8641` i denne mappen → http://localhost:8641
- Publiser endringer: `node deploy.mjs "hva som er nytt"` (bumper service worker-cachen,
  committer og pusher til GitHub Pages)
- Ikonene genereres med `python make_icons.py`
