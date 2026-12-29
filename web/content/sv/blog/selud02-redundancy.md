---
title: Redundans på delar av vår nätverksinfrastruktur
description: Vi har släppt redundans för våra publika IP-adresser på SELUD02-zonen.
date: "2025-04-26"
author: Axel Olausson Holtenäs
locale: sv
slug: selud02-redundancy
cover: i-ph-network-fill
timeline: Vi inför redundans för våra publika IP-adresser på SELUD02.
tags:
  - hosting
---

Vi är glada att kunna meddela att vi har nyss släppt redundans för våra publika IP-adresser på SELUD02-zonen.

Till er som har maskiner hos oss vill vi därför be er att ändra er gateway från `185.65.132.141` till `172.31.1.1` för att ta del av detta.

De nya adresserna är:

| Router | IPv4 | IPv6 |
| --- | --- | --- |
| **Båda** | `172.31.1.1` | `fe80::1` |
| **edge01** | `172.31.1.2` | `fe80::2` |
| **edge02** | `172.31.1.3` | `fe80::3` |

Det är även möjligt för er som har BGP med oss att peera med båda routrarna. Vid önskan om detta, kontakta oss på [ops@zyner.org](mailto:ops@zyner.org)!

::warning
Det är inte längre möjligt att använda den gamla gatewayen `185.65.132.141`.
::
