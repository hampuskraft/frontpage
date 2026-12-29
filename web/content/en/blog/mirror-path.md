---
title: A new path for the mirror
description: The mirrors move from /mirror/ to the root.
date: "2026-08-24"
author: Axel Olausson Holtenäs
locale: en
slug: mirror-path
cover: i-ph-folder-fill
timeline: We move the mirrors from /mirror/ to the root.
tags:
  - mirror
---

We are moving all mirrors. `/mirror` is deprecated.

| Path | Example |
| --- | --- |
| **Previous** | `mirror.zyner.org/mirror/archlinux` |
| **New** | `mirror.zyner.org/archlinux` |

We can now be reached over the following protocols:

| Protocol | Address |
| --- | --- |
| HTTP | [http://mirror.zyner.org](http://mirror.zyner.org) |
| HTTPS | [https://mirror.zyner.org](https://mirror.zyner.org) |
| rsync | [rsync://mirror.zyner.org](rsync://mirror.zyner.org) |

::note
Both paths work at present. The previous path is not guaranteed going forward, and we therefore ask you to update the path on your machines.
::

The change is carried out because some distributions, including Debian, require the path `/debian`. The prefix `/mirror` then serves no purpose. Placement at the root also provides a clearer overview of the available mirrors.

New mirrors can be requested by email to [ops@zyner.org](mailto:ops@zyner.org).
