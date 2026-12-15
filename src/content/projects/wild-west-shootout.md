---
title: Wild West Shootout
summary: A rowdy Wild West showdown game I made with a friend. It's a physical party game today, and a video game for PC is coming to Steam next month.
years: 2026 – present
role: Made with a friend · I build the video game and the website
status: live
callout: Coming to Steam · January 2027
url: https://wildwestshootoutgt.com/
highlights:
  - "Built in Unreal Engine 5, mostly C++"
  - "Online play through Steam, with text and voice chat"
  - "The physical edition is on sale now through a storefront I built"
tags: [Unreal Engine 5, C++, Steam multiplayer, Cloudflare Workers, Stripe, Game design]
cover: ../../assets/projects/wild-west-shootout.jpg
coverAlt: The Wild West Shootout home page, with the game's title logo over a desert sky and the box art showing two masked outlaws facing off on a frontier street.
featured: true
order: 3
---

## The game

**Wild West Shootout** is a rowdy showdown for outlaws who'd rather shoot first and count their money later. Players load bullets, guard their hearts and dodge at just the right moment, trying to outlast and outsmart the other gunslingers and ride off with the biggest bag of cash in town.

I made it with a friend. It started as a physical party game, which is on sale now, and the title and artwork are our own, with copyright and trademark registrations pending.

## The video game

The PC version comes out on **Steam in January 2027**. It's built in **Unreal Engine 5**, mostly in C++, and adapts the party game for the screen:

- **Online multiplayer through Steam:** invite friends or browse open tables, with text and voice chat, or connect directly by IP address.
- **A turn timer** keeps the table moving, standing in for the board game's early ending.
- **Two ways to play:** Classic plays the rulebook as written, and Wild adds surprise visitors who crash the showdown.
- **Computer opponents** with distinct personalities, from trigger-happy to cautious, fill empty seats.
- **A tutorial** for new outlaws, an action history so nobody misses a shot, and a victory screen where the table votes.
- **The town itself as the stage:** the title screen acts out the box art's showdown on the main street.

## The website

I also built the game's storefront at [wildwestshootoutgt.com](https://wildwestshootoutgt.com/). The goal was a page that loads instantly on a phone, shows off the art and gets people to checkout in one tap.

- **No build step and no dependencies.** It's a single static HTML page and one stylesheet, with all colors in CSS variables.
- **Optimized artwork.** The print-resolution box art and token designs are turned into web-sized WebP images with JPG/PNG fallbacks at two widths (ImageMagick and `cwebp`), so phones never download the full-size art.
- **Checkout through Stripe Payment Links.** The site never handles card data and needs no backend.
- **Hosting on Cloudflare Workers** with static assets, connected to GitHub so every push to `master` deploys automatically.
