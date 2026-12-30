# Project Brief — Breakfast Restaurant Landing Page

## 1. Project goal

Build a lightweight, mobile-first, static website for **Bánh Cuốn Nóng Ngọc Dung**, a Vietnamese breakfast shop. The website should help a hungry visitor quickly:

1. Understand what the shop sells.
2. Read exact menu names and prices.
3. Call the shop to order or ask questions.
4. Open the shop's verified Zalo/Facebook channel when those destinations are supplied.
5. Open the owner-provided Google Maps location link and find the shop.

## 2. Audience and context

- Primary: nearby customers browsing on a phone before or during breakfast hours.
- Secondary: customers buying bánh cuốn/bánh ướt by the kilogram.
- Context: short attention span, one-hand mobile use, likely mobile data, immediate need for menu/pricing/contact/location.

## 3. Verified menu content

| Group | Item | Price | Unit |
|---|---|---:|---|
| Món nóng | Bánh cuốn / Bánh ướt nóng | 30.000đ | — |
| Món nóng | Bún chả Hà Nội | 30.000đ | — |
| Món nóng | Bún mọc chả củ cải trắng | 30.000đ | — |
| Món nóng | Bún mọc sườn non | 40.000đ | — |
| Bán theo ký | Bánh cuốn ký | 60.000đ | 1 ký |
| Bán theo ký | Bánh ướt ký | 50.000đ | 1 ký |
| Món thêm | Chả thêm | 3.000đ | 1 miếng |
| Món thêm | Chả lụa | 90.000đ | 1 cây (nửa ký) |
| Món thêm | Chả Quế Chiên | 90.000đ | 1 cây (nửa ký) |

Do not infer quantity, serving size, toppings, ingredients, or bundle details not stated by the owner.

## 4. Confirmed business identity, contact and location

- Official display name: `Bánh Cuốn Nóng Ngọc Dung`
- Official physical address: `353D, đường Lã Xuân Oai, phường Long Phước, Thành phố Hồ Chí Minh.`
  - Street address: `353D, đường Lã Xuân Oai`
  - Ward / Locality: `Phường Long Phước`
  - Region / City: `Thành phố Hồ Chí Minh`
  - Country: `VN`
- Phone display: `0388 506 360`
- Phone link: `tel:0388506360`
- Open daily 05:00–10:30. The owner confirmed on 2026-12-30 that orders are accepted before 05:00. Confirm collection time with the shop.
- Owner-provided Google Maps link: `https://maps.app.goo.gl/RoiN2qYnvUcMYCFQ6`
- Owner confirmed the Maps and Zalo destinations on 2026-12-30. Zalo: https://zalo.me/0388506360

## 5. Missing facts — must not be invented

- Logo / official brand artwork (the brand name itself is confirmed; use a typographic wordmark temporarily).
- Facebook page URL.
- Geographic coordinates (latitude/longitude) must not be fabricated; add only after validating actual business storefront pin.
- Whether the shop offers delivery, shipping, or table seating.
- Real photos of dishes, shop front, preparation area, and dining space. Temporary local placeholders are included and must be replaced before launch.
- Any awards, years of operation, customer reviews, special ingredients, or quality claims.

## 6. Product scope

### In scope for V1
- One-page landing page.
- Desktop/tablet/mobile layouts.
- Hero and quick actions.
- Menu with text, categories, and prices.
- Shop introduction/story using verified content only.
- Gallery with local placeholders during development; replace them with owner-approved real photos before launch.
- Contact block, tap-to-call, opening time range `05:00–10:30`, and the owner-provided Maps link. Add Zalo/Facebook only after their real destinations are verified.
- Basic metadata and local SEO foundation.

### Out of scope for V1
- Backend, database, admin dashboard, authentication.
- Cart, checkout, payment, live order tracking.
- Table reservation system.
- Customer accounts, loyalty, chatbot, analytics tracking (unless separately approved).
- 3D product viewer or Three.js scene.

## 7. Primary success criteria

- A mobile visitor can reach menu/prices immediately.
- A mobile visitor can call with one tap.
- The menu remains readable at 320 CSS px without horizontal scrolling.
- Brand name, menu/price/contact values, opening time range, and map destination match the owner's supplied information.
- Site loads quickly on mobile data and uses actual shop photography before launch.
