---
title: Wild West Shootout
summary: A tabletop showdown game I made with a friend, and the storefront I built to sell it.
years: "2026"
role: Game made with a friend · I built the site
status: live
url: https://wildwestshootoutgt.com/
tags: [HTML / CSS, Cloudflare Workers, Stripe, Image optimization, Game design]
cover: ../../assets/projects/wild-west-shootout.jpg
coverAlt: The Wild West Shootout home page, with the game's title logo over a desert sky and the box art showing two masked outlaws facing off on a frontier street.
featured: true
order: 2
---

## The game

**Wild West Shootout** is a rowdy tabletop showdown for outlaws who'd rather shoot first and count their money later. Players load bullets, guard their hearts and dodge at just the right moment, trying to outlast and outsmart the other gunslingers and ride off with the biggest bag of cash in town.

I made the game with a friend. The title and artwork are our own, with copyright and trademark registrations pending.

## The site

I built the game's storefront at [wildwestshootoutgt.com](https://wildwestshootoutgt.com/). The goal was a page that loads instantly on a phone, shows off the art and gets people to checkout in one tap.

- **No build step and no dependencies.** It's a single static HTML page and one stylesheet, with all colors in CSS variables.
- **Optimized artwork.** The print-resolution box art and token designs are turned into web-sized WebP images with JPG/PNG fallbacks at two widths (ImageMagick and `cwebp`), so phones never download the full-size art.
- **Checkout through Stripe Payment Links.** The site never handles card data and needs no backend.
- **Hosting on Cloudflare Workers** with static assets, connected to GitHub so every push to `master` deploys automatically.
- **Link previews** with Open Graph tags and a dedicated share image, so the box art shows up wherever the link is posted.
