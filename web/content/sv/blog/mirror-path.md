---
title: Ny sökväg för spegeln
description: Speglarna flyttas från /mirror/ till roten.
date: "2026-08-24"
author: Axel Olausson Holtenäs
locale: sv
slug: mirror-path
cover: i-ph-folder-fill
timeline: Vi flyttar speglarna från /mirror/ till roten.
tags:
  - mirror
---

Vi flyttar alla speglar. `/mirror` avvecklas.

| Sökväg | Exempel |
| --- | --- |
| **Tidigare** | `mirror.zyner.org/mirror/archlinux` |
| **Ny** | `mirror.zyner.org/archlinux` |

Vi kan numera nås över följande protokoll:

| Protokoll | Adress |
| --- | --- |
| HTTP | [http://mirror.zyner.org](http://mirror.zyner.org) |
| HTTPS | [https://mirror.zyner.org](https://mirror.zyner.org) |
| rsync | [rsync://mirror.zyner.org](rsync://mirror.zyner.org) |

::note
Båda sökvägarna fungerar för närvarande. Den tidigare sökvägen garanteras inte framöver, och vi ber er därför att uppdatera sökvägen på era maskiner.
::

Ändringen genomförs eftersom vissa distributioner, däribland Debian, förutsätter sökvägen `/debian`. Prefixet `/mirror` saknar därmed funktion. Placering i roten ger därtill en tydligare överblick över tillgängliga speglar.

Nya speglar kan efterfrågas via e-post till [ops@zyner.org](mailto:ops@zyner.org).
