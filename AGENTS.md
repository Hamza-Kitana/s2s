## S2S site

- Gang content lives in src/lib/gang-data.ts; pages read from it (single place to edit names/links).
- Member portraits live in `public/members/` and are referenced via `image` fields in gang-data.
- Gallery shots live in `public/ss/` and are listed in `GALLERY` in gang-data.
- Site-wide fixed video background (`HOME_BG_VIDEO` via SiteBackground); dimmer on non-home pages.
- Site soundtrack is the background video audio (SiteMusic mute/volume controls).
- Site is Arabic RTL by default with EN/AR toggle (`I18nProvider`); white-on-black tokens in :root (no .dark class).
