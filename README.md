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

- **Personlig onboarding** — fortell appen hvem du er: navn, hvorfor du er her,
  identiteter (fra forslag eller helt egne), vaner knyttet til identitetene dine
  (forslagsbank per identitet + egendefinerte med egen cue), fristelser med *dine*
  beløp, og et sparemål («Hellas-tur — 15 000 kr»).
- **Hjem** — hilser på deg med navn, viser «hvorfor»-setningen din, dagens vaner
  (hver avhuking er «en stemme» på den identiteten vanen bygger, med ekte
  dag-for-dag-strekker), dagens forbruk, dagens sparte fristelser og fremdriften
  mot sparemålet ditt.
- **Før inn (+)** — før et kjøp med talltastatur og kategori, eller før et «bevisst valg»:
  en fristelse du droppet, som bokføres som sparing.
- **Innsikt** — stemme-rutenett og brukt/spart-søyler for de siste 7 dagene (ekte data),
  rentes rente-kurve med din egen forventede avkastning, og «i dette tempoet når du
  målet om ~N måneder».
- **Innstillinger (⚙)** — rediger alt når som helst: profil, identiteter, vaner
  (arkivering beholder historikken), fristelser og beløp, sparemål, avkastning,
  konto — og «Start på nytt» hvis du vil begynne helt på nytt.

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
