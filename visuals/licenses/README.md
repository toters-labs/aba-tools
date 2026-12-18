# Bundled third-party files

| What | Version | Where it came from | Licence | Licence file |
|---|---|---|---|---|
| OpenMoji pictures (537 of them, in `../pictures.js`) | 17.0.0 (released 2026-04-23) | Official GitHub release of `hfg-gmuend/openmoji`: `openmoji-svg-color.zip`, `openmoji-svg-black.zip`; metadata `data/openmoji.json` at tag 17.0.0 | CC BY-SA 4.0 | `OpenMoji-CC-BY-SA-4.0.txt` (the release's `LICENSE.txt`) |
| Andika font, Regular and Bold (`../fonts/`) | 7.000 | SIL's official Andika download page: `Andika-7.000.zip`, files `web/Andika-Regular.woff2` and `web/Andika-Bold.woff2`, unmodified | SIL Open Font License 1.1, Reserved Font Names "Andika" and "SIL" | `Andika-OFL.txt` |

Downloaded 2026-12-18. SHA-256 of the downloads:

```
59b0cd9f6fe033818fc02585cea42bea9fba5d68a4d3a3639bfe5d5cc3805689  openmoji-svg-color.zip
f127e2cfd5e8fb17c2a5ec6ec73a66c954a83588ffd1d91047988fc6b70f26e8  openmoji-svg-black.zip
ab181dd523021dfbe2b98a13d96ab384b7b3014d17815261bc267fb39d9a211b  openmoji.json
88ba6ea41ef4a8e5214b090df8fa2983be1babe4843efaa99cdb6078b0e2c070  Andika-7.000.zip
bd46cba17fb1ee30023f88376810cee1787c918d34933e0d761485375e2c1bcb  Andika-Regular.woff2
d42a45070e8e85ed4122a56c826fd3e894ba5ea205fcda6c6bcd000efabff208  Andika-Bold.woff2
```

## Credit text
In the app (About):
> Pictures: OpenMoji – the open-source emoji and icon project (openmoji.org). License: CC BY-SA 4.0 (creativecommons.org/licenses/by-sa/4.0). Labels and search words were added by ABA Tools; the pictures are unchanged except for file size. OpenMoji does not endorse this tool.

On every printed page:
> Pictures: OpenMoji (openmoji.org), CC BY-SA 4.0

What we did to the pictures: removed spaces and line breaks from the SVG code and rounded numbers to 2 decimals. The black-and-white "outline" picture is the colour file's own line layer, which is how OpenMoji's black set is made; where OpenMoji's black file differs, its black file is used.
