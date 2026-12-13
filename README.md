# Your Game Character's One-Line Yelp Review of How You Play

[![make.fun · u-azazex-your-game-character-s-one-line-yelp-review-d1c01153](https://make.fun/badge/u-azazex-your-game-character-s-one-line-yelp-review-d1c01153.svg)](https://make.fun/bounty/u-azazex-your-game-character-s-one-line-yelp-review-d1c01153)
[![rank](https://make.fun/badge/u-azazex-your-game-character-s-one-line-yelp-review-d1c01153/ardanfthllh/game-character-yelp/rank.svg)](https://make.fun/bounty/u-azazex-your-game-character-s-one-line-yelp-review-d1c01153)
[![reward](https://make.fun/badge/u-azazex-your-game-character-s-one-line-yelp-review-d1c01153/ardanfthllh/game-character-yelp/reward.svg)](https://make.fun/bounty/u-azazex-your-game-character-s-one-line-yelp-review-d1c01153)

## About

A one-line entry for the make.fun Mini "Your Game Character's One-Line Yelp
Review of How You Play": a video game character rates the player who controls
them, Yelp style, in at most 199 characters.

## The entry

> 2/5: He reloads every conversation until I sound charming, then pauses a boss fight to make me eat 47 cheese wheels. Would not be controlled again: I die polite and lactose-intolerant.

## Why this line

The two-star verdict sets the tone before the first complaint. Instead of a
generic AFK or loot gripe, it names two habits any RPG player recognises
instantly: reloading dialogue until the character sounds charming, and
pausing a boss fight to force-feed the hero an absurd pile of cheese wheels
as healing. "Would not be controlled again" is the Yelp sign-off twisted
into the character's actual job, and the polite-but-lactose-intolerant
ending lets the character stay petty to the last word. At 184 characters it
sits comfortably inside the 199-character gate.

## How to run

```sh
OUTPUT_DIR=/tmp/game-character-yelp-out node main.ts
cat /tmp/game-character-yelp-out/entry.txt
```

With no environment variable set, the program writes to `/output/entry.txt`,
which is where the make.fun grader expects it. Node standard library only,
no network.

Gate check: the entry is 184 characters on one line, inside the kit's
1–199 character limit for `/output/entry.txt`; no strategy note is required.
