# Self-hosted fonts

The site loads its fonts from these files with `next/font/local`. They used to
come through `next/font/google`, but Google Fonts now sometimes serves a
family from `fonts.gstatic.com/l/font?kit=…` URLs. Next 16.3.5 can't load
those: `next build` fails with "Cannot read properties of null (reading '1')"
and `next dev` (Turbopack) fails with "next/font/google queries have exactly
one entry". Self-hosting removes the build's dependency on Google entirely.

Each file is the Latin subset Google serves for that family. Most are
variable fonts covering the whole weight range used on the site.

All families are under the SIL Open Font License 1.1: Geist, Geist Mono,
Unbounded, Inter, Archivo, Fraunces, Barlow Condensed, JetBrains Mono,
Instrument Serif, Anton, Bodoni Moda.
