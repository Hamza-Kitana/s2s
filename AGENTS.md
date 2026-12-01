## S2S site

- Gang content lives in src/lib/gang-data.ts; pages read from it (single place to edit names/links).
- Member portraits live in `public/members/` and are referenced via `image` fields in gang-data.
- Site-wide fixed YouTube background (`HOME_BG_VIDEO_ID` via SiteBackground); dimmer on non-home pages.
- Site soundtrack (`SITE_MUSIC_ID` via SiteMusic) with mute/volume controls.
- Site is Arabic RTL, white-on-black tokens in :root (no .dark class).
