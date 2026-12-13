# Restaurant website template · Konoba Lanterna

Free Next.js website template from **Ricky's Web Templates**.
Live preview: https://www.rickyswebtemplates.com/free-web-templates/restaurant

Built with Next.js 15 (App Router), React 19, TypeScript and Tailwind CSS 3.
Heading font: Cormorant Garamond (self-hosted with Fontsource, no Google Fonts requests).

## Getting started

You need [Node.js](https://nodejs.org) 20 or newer.

```bash
npm install
npm run dev
```

Open http://localhost:3000 in your browser. Changes appear as soon as you save a file.

## Customize

| What | Where |
| --- | --- |
| All texts, prices, contact details, SEO title and description | `src/content/template.json` |
| Colours: pick palette 0 to 4 | `ACTIVE_PALETTE` in `src/template-kit/ColorSwitcher.tsx` |
| Your own colours (RGB, e.g. "37 99 235") | `src/template-kit/palettes.ts` |
| Photos | `public/images/restaurant/`, paths in `src/content/template.json` |
| Layout and sections | `src/templates/restaurant/` |
| Heading font | `src/template-kit/fonts.css` and the font import in the template file |
| Footer credit link "Website template: Ricky's Web Templates" (optional, you may remove it) | `<TemplateCredit />` in `src/templates/restaurant/`, component in `src/template-kit/TemplateCredit.tsx` |

- Keep the structure of `template.json` the same; change only the values.
- An empty image path (`"image": ""`) shows a placeholder with the recommended size (`imageLabel`).
- Enquiry forms open the visitor's e-mail program with the message filled in, so they need no server.
  The receiving address is the e-mail in `template.json`.
- To remove a section, delete its line in the main component (e.g. `<Testimonials c={c} />`) and its menu item in `nav`.

Step-by-step guide: https://www.rickyswebtemplates.com/blog/how-to-customize-a-nextjs-template

## Customize with AI

The template is ready for AI coding assistants. **AI-GUIDE.md** explains the structure and the rules;
Claude Code reads it through CLAUDE.md, Cursor, Codex and Copilot through AGENTS.md. Open the project in your
AI tool and ask, for example: *"Turn this into a website for a bakery in Ljubljana. Rewrite all texts in
template.json."* With ChatGPT, paste AI-GUIDE.md and template.json into the chat.
Ready-made prompts to make the template yours step by step are in **PROMPTS.md**.

## Google and AI search

- Structured data (schema.org Restaurant, plus FAQ if the template has one) is added to the page
  automatically from template.json.
- `/llms.txt` gives AI assistants a plain-text summary of the website.
- `/robots.txt` and `/sitemap.xml` are generated automatically (add new pages in `src/app/sitemap.ts`).
- Meta tags for search and social sharing (title, description, canonical, hreflang, Open Graph, Twitter card) are set in `src/app/page.tsx` from `meta` in template.json.
- Copy `.env.example` to `.env.local` and set `NEXT_PUBLIC_SITE_URL` to your real address (also on your host).

## Publish

### As a plain HTML website (any hosting)

The folder **html/** already contains the finished website as plain HTML, CSS, JS and images.
Upload everything inside it to the root folder of your hosting (for example `public_html` via FTP
or the cPanel file manager) and the site is online. No Node.js, no build step.

After you change texts or photos, run `npm run build`: the updated website is written to the
folder **out/**. Upload its contents the same way. Set `NEXT_PUBLIC_SITE_URL` in `.env.local`
before building, so sitemap.xml, robots.txt and the structured data contain your real address.

Tip: the site must be at the root of a domain or subdomain (https://www.your-business.com/),
not in a subfolder, and opening index.html straight from your computer will not load the styles.
Preview it locally with `npm run preview` instead.

### On Vercel, Netlify or Cloudflare Pages

Push the project to GitHub and import it. They detect Next.js and build it automatically.

## Need help?

We set up templates as turnkey websites (domain and hosting included) and customize them by the hour:
https://www.rickyswebtemplates.com/web-design-services

## License

Free for personal and commercial use. Reselling or redistributing the template itself is not allowed.
See LICENSE.txt and https://www.rickyswebtemplates.com/license
