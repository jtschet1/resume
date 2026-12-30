---
title: Liberty Soaps
summary: A new website for a friend's small business, which makes soap from grass-fed tallow, milk and honey. It replaced their old Squarespace site.
years: "2026"
role: Design and development · for a friend's small business
status: live
url: https://www.libertysoaps.com/
highlights:
  - "Designed around the product, down to the soap's crinkle-cut edge"
  - "A cart that hands off to the order form the owner already used"
  - "Static pages with under 2 KB of JavaScript"
tags: [Astro, TypeScript, HTML / CSS, Cloudflare Workers, Web design]
cover: ../../assets/projects/liberty-soaps.jpg
coverAlt: The Liberty Soaps home page. The headline "Real soap from tallow, milk and honey" sits on a lavender background beside a photo of three stacked soap bars, with a wavy edge along the top of the photo and the bottom of the section.
featured: true
order: 5
---

## The business

**Liberty Soaps** makes small-batch soap from grass-fed tallow, whole milk and raw honey. A friend of mine runs it, and I designed and built its new website to replace the old Squarespace one.

I built two versions to choose from: a classic one, and a flashy one with a 3D soap bar and an animated cow. The owner picked the classic, so that's the one that's live.

## The site

- **Home:** what the soap is, what's in it and what it costs.
- **Shop:** the Milk & Honey bar, with a quantity picker, a cart, the full ingredient list and where to buy one in person.
- **About our soap:** why they use tallow, and why the glycerin stays in the bar.
- **Recipe:** their free recipe for making soap at home, with the lye safety steps up front and a layout made for printing.

## How it's built

- **Ordering that fits how they work.** The owner already took orders through a Google Form and emailed back a payment link. The cart opens that same form with the number of bars filled in, so the site needs no backend and never handles payment details.
- **A look taken from the soap.** The bars are cut with a crinkle cutter, so the same wave runs along the edges of sections and photos. It's one small SVG used as a CSS mask.
- **Light pages.** The site is static Astro with under 2 KB of JavaScript, all of it for the shop and the print button. The main product photo went from 4.9 MB to WebP versions of 206 KB or less, sized for each screen.
- **Old links still work.** Addresses from the Squarespace site redirect to the matching new pages, and canonical links tell search engines which address counts.
- **Easy to update.** The price, product details and contact links live in one file.
- **Hosting on Cloudflare Workers** as static assets.
