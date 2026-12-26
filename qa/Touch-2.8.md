# Crownvale | Touch session measurements

These are separate offline Chrome runs on a mobile viewport with software graphics. Some overlap in wall time. Do not add them together. The tests use game state to plan moves and actual controls to act. The player has perfect map knowledge and uses puzzle hints. Elapsed times include travel. Only complete meter intervals were included. See [sampling](../tests/realtime28.cjs#L16) and [route driver](../tests/journey28.cjs#L20).

## [opening28](opening28.log)

[Raw samples](opening28.jsonl) · Passed · 615.2 sampled seconds · 1143 recorded pointer starts · 0 storage warnings. JS heap samples 29.4 to 113.9 MiB.

| Scene | Frame gaps | Typical p50 ms | Typical p95 ms | Worst p95 ms | Over 100 ms | Audio signal / sampled | Peak |
|---|---:|---:|---:|---:|---:|---:|---:|
| menu | 25 | n/a | n/a | n/a | 3 | 1069 / 1075 | 0.236 |
| dungeon | 20187 | 23 | 24 | 24 | 0 | 57399 / 57404 | 0.181 |
| town | 57 | n/a | n/a | n/a | 0 | 347 / 348 | 0.233 |
| build | 92 | n/a | n/a | n/a | 0 | 226 / 226 | 0.207 |
| road | 4671 | 23 | 24 | 24 | 0 | 13350 / 13350 | 0.231 |
| wild | 2312 | 23 | 24 | 24 | 0 | 6619 / 6622 | 0.152 |

## [firstSaga28](firstSaga28.log)

[Raw samples](firstSaga28.jsonl) · Passed · 2655.7 sampled seconds · 4707 recorded pointer starts · 0 storage warnings. JS heap samples 31.3 to 94.3 MiB.

47 wins · 73 stages · 727 door crossings · 0 losses · 7 verified reloads. Median expedition 51 s, longest 169 s. Wall time 2721 s, 411 engagements, 662 dodges, 15 gates, 21 upgrades.

| Scene | Frame gaps | Typical p50 ms | Typical p95 ms | Worst p95 ms | Over 100 ms | Audio signal / sampled | Peak |
|---|---:|---:|---:|---:|---:|---:|---:|
| town | 37 | n/a | n/a | n/a | 4 | 214 / 222 | 0.225 |
| menu | 131 | n/a | n/a | n/a | 6 | 7128 / 7170 | 0.226 |
| road | 12762 | 23 | 24 | 25 | 0 | 36218 / 36218 | 0.234 |
| saga | 103291 | 23 | 24 | 24 | 7 | 297279 / 297279 | 0.224 |

## [lateSaga28](lateSaga28.log)

[Raw samples](lateSaga28.jsonl) · Passed · 945.3 sampled seconds · 1763 recorded pointer starts · 0 storage warnings. JS heap samples 55.4 to 174.1 MiB.

7 wins · 21 stages · 206 door crossings · 0 losses · 3 verified reloads. Median expedition 130 s, longest 186 s. Wall time 966 s, 162 engagements, 399 dodges, 11 gates, 0 upgrades.

| Scene | Frame gaps | Typical p50 ms | Typical p95 ms | Worst p95 ms | Over 100 ms | Audio signal / sampled | Peak |
|---|---:|---:|---:|---:|---:|---:|---:|
| town | 19 | n/a | n/a | n/a | 5 | 19 / 23 | 0.064 |
| menu | 10 | n/a | n/a | n/a | 2 | 2509 / 2528 | 0.181 |
| road | 884 | 23 | 24 | 24 | 5 | 2518 / 2518 | 0.066 |
| saga | 40019 | 23 | 24 | 24 | 72 | 115152 / 115152 | 0.196 |

## [thorn28](thorn28.log)

[Raw samples](thorn28.jsonl) · Passed · 960.3 sampled seconds · 1394 recorded pointer starts · 0 storage warnings. JS heap samples 53.1 to 193.6 MiB.

10 wins · 18 stages · 160 door crossings · 0 losses · 1 verified reloads. Median expedition 72 s, longest 223 s. Wall time 974 s, 146 engagements, 370 dodges, 3 gates, 0 upgrades.

| Scene | Frame gaps | Typical p50 ms | Typical p95 ms | Worst p95 ms | Over 100 ms | Audio signal / sampled | Peak |
|---|---:|---:|---:|---:|---:|---:|---:|
| town | 9 | n/a | n/a | n/a | 2 | 49 / 51 | 0.183 |
| menu | 51 | n/a | n/a | n/a | 1 | 1662 / 1671 | 0.192 |
| road | 2360 | 23 | 24 | 24 | 10 | 6716 / 6716 | 0.069 |
| saga | 39471 | 23 | 24 | 24 | 155 | 113483 / 113483 | 0.203 |

## [field28-play](field28-play.log)

[Raw samples](field28-play.jsonl) · Passed · 120.0 sampled seconds · 205 recorded pointer starts · 0 storage warnings. JS heap samples 75.1 to 267.9 MiB.

| Scene | Frame gaps | Typical p50 ms | Typical p95 ms | Worst p95 ms | Over 100 ms | Audio signal / sampled | Peak |
|---|---:|---:|---:|---:|---:|---:|---:|
| menu | 2 | n/a | n/a | n/a | 0 | 71 / 83 | 0.093 |
| wild | 4201 | 23 | 24 | 24 | 0 | 11966 / 11992 | 0.155 |
| town | 18 | n/a | n/a | n/a | 2 | 28 / 30 | 0.045 |
| road | 1148 | 23 | 24 | 24 | 2 | 3253 / 3253 | 0.068 |

Each typical value is the median of that percentile across scene samples with at least 30 recorded frame intervals. The worst column is the maximum p95 from those samples. Counts include short samples. A frame gap counts only when the renderer reports a new frame. Scene transitions reset timing. A quiet sample is a peak below 0.0001 at the master analyser. Samples require a running context. These measurements cannot establish speaker quality, absence of frame drops, thermal performance or enjoyment.
