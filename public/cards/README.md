# Adding Card Images

## Image Specs
- Format: PNG with transparent background (preferred) or JPG
- Size: 800 x 500px (standard credit card ratio 1.586:1)
- File size: Under 100KB (optimize with TinyPNG)

## File Location
Place images in: `public/cards/`

## Naming Convention
Use the card slug: `{slug}.png`

Examples:
- `public/cards/hdfc-infinia-metal.png`
- `public/cards/sbi-cashback.png`
- `public/cards/icici-amazon-pay.png`
- `public/cards/axis-ace.png`
- `public/cards/hdfc-swiggy.png`
- `public/cards/idfc-first-wealth.png`
- `public/cards/scapia.png`
- `public/cards/axis-atlas.png`
- `public/cards/hsbc-live-plus.png`
- `public/cards/axis-airtel.png`
- `public/cards/yes-kiwi.png`

## Where to Get Card Images

### Method 1: Official Bank Sources (Best)
- Banks provide card images on their product pages
- Right-click → "Save Image As" on the card product page
- These are public marketing materials — safe to use

### Method 2: Screenshot from Bank App
- Open the bank's mobile app
- Go to Card section → your card details
- Screenshot the card → crop to just the card
- Remove any personal info (name, number)

### Method 3: Google Images
- Search: "[card name] credit card png"
- Look for official bank site results
- Check image resolution is at least 600px wide

## After Adding Images
Images are automatically picked up — no code changes needed.
The card grid and detail pages use `onError` fallback,
so if an image is missing, the gradient placeholder shows instead.

## Affiliate Links
Update `apply_url` in `src/data/card-details.ts` for each card.
When you join an affiliate program (e.g., Cred, BankBazaar, CardExpert),
replace the direct bank URLs with your tracked affiliate URLs.

Example affiliate programs for Indian credit cards:
- BankBazaar Partner Program
- PaisaBazaar Affiliate
- CashKaro (referral links)
- Cred Partner Program
- Direct bank affiliate programs (HDFC, ICICI, Axis)
