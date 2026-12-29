---
title: Redundancy on parts of our network
description: We have introduced redundancy for our public IP addresses in the SELUD02 zone.
date: "2025-04-26"
author: Axel Olausson Holtenäs
locale: en
slug: selud02-redundancy
cover: i-ph-network-fill
timeline: We introduce redundancy for our public IP addresses at SELUD02.
tags:
  - hosting
---

We are glad to say that we have just introduced redundancy for our public IP addresses in the SELUD02 zone.

If you have machines with us, please change your gateway from `185.65.132.141` to `172.31.1.1` to take part in this.

The new addresses are:

| Router | IPv4 | IPv6 |
| --- | --- | --- |
| **Both** | `172.31.1.1` | `fe80::1` |
| **edge01** | `172.31.1.2` | `fe80::2` |
| **edge02** | `172.31.1.3` | `fe80::3` |

It is also possible to peer with both routers if you have BGP with us. If you want that, contact us at [ops@zyner.org](mailto:ops@zyner.org)!

::warning
It is not possible to use the old gateway `185.65.132.141` anymore.
::
