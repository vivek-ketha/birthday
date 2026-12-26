# Dear Bunny — Birthday Website (`dearbunny.life`)

A handcrafted romantic birthday website for **My Dearest Bunny**, built with React + Vite and ready to deploy on **Vercel** with your GoDaddy domain **`dearbunny.life`**.

## 1. Add Your Photos (`photos/` folder)

Drop all your photos (or short video clips) directly into:

```text
photos/
```

- **Supported photo formats:** `.jpg`, `.jpeg`, `.png`, `.webp`, `.gif`, `.avif` (plus iPhone `.HEIC` files are automatically converted to `.jpg` on your Mac when running `npm run dev` or `npm run build`!)
- **Supported video clips:** `.mp4`, `.mov`, `.webm`
- **Cover photo tip:** Name your favorite portrait `cover.jpg` (or `01-...jpg`) and it will automatically appear in the arched golden heirloom frame at the top of the page!
- **Custom captions tip:**
  - Any descriptive filename like `01 - Our Engagement Day.jpg` automatically displays *"Our Engagement Day"* as its caption.
  - Generic phone names like `IMG_1234.jpg` automatically get sweet romantic captions.
- **Optional custom song:** Drop an `.mp3` or `.m4a` file into `photos/` and the *"Play Soft Melody"* button will play your song! (Otherwise it plays a gentle built-in romantic music-box melody.)

## 2. Preview Locally

```bash
npm run dev
```

## 3. Customize the Love Letter or Text

Open [`src/letterConfig.js`](./src/letterConfig.js) to tweak any part of the birthday letter, greeting, reasons, or captions.

## 4. Deploy to Vercel & Connect `dearbunny.life` (GoDaddy)

### Deploy to Vercel
Run from this folder:

```bash
npx vercel --prod
```

*(Or push this folder to a private GitHub repository and import it at [vercel.com/new](https://vercel.com/new).)*

### Connect `dearbunny.life` from GoDaddy to Vercel
1. In your **Vercel Project Dashboard**, go to **Settings → Domains**, type **`dearbunny.life`**, and click **Add**.
2. Open **GoDaddy → My Products → `dearbunny.life` → DNS / Manage DNS**:
   - Remove any default GoDaddy "Parked" or "Coming Soon" `A` / `CNAME` records on `@` and `www`.
   - Add / update these two DNS records:
     | Type | Name | Value | TTL |
     | :--- | :--- | :--- | :--- |
     | **A** | `@` | `76.76.21.21` | Default (600s / 1 hr) |
     | **CNAME** | `www` | `cname.vercel-dns.com` | Default (600s / 1 hr) |

*(Note: Vercel's Domains screen may show a project-specific `A` IP or `CNAME` target — if Vercel shows custom values there, copy the exact values shown in your Vercel Domains tab.)*

Within a few minutes, Vercel automatically provisions free HTTPS SSL so **`https://dearbunny.life`** goes live!
