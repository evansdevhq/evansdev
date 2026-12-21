# Evansdev Commerce

A premium multi-page e-commerce storefront built by **Evansdev** — original branding,
Jumia-level shopping experience, phone-first and fast.

**Live:** https://evansdevhq.github.io/evansdev/ecommerce/

## Pages
- `index.html` — hero carousel, flash deals with countdown, categories, best sellers
- `shop.html` — search, category / price / rating filters, sorting
- `deals.html` — flash deals (30%+ off) with live countdown
- `product.html?id=` — gallery, options, quantity, buy now, specs, reviews, related items
- `cart.html` — quantity controls, promo code (`EVANS10` = 10% off), free-delivery progress
- `checkout.html` — delivery form, payment methods, order confirmation (showcase: no real payment)
- `account.html` — sign in, wishlist, member dashboard
- `orders.html` — order history with delivery tracking timeline
- `help.html` — delivery, returns, payments, selling FAQ

Cart, wishlist, account and orders persist in the browser via localStorage.
Pure HTML/CSS/JS — no build step, loads fast on any phone.
