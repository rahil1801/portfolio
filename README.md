# Nibras – Portfolio Website

> **Nibras** means **"Guiding Light"**, and this portfolio is designed to be just that. A guiding light that showcases my journey, skills, and vision as a developer.

---
# Project URL
Link: https://nibras-rahil.vercel.app/

<img width="1900" height="918" alt="Nibras-head" src="https://github.com/user-attachments/assets/430e000b-3059-41a4-a015-369a7d18f1b6" />


## About Me  
Hi, I'm **Rahil Alam** — a passionate developer who loves building impactful applications with modern web technologies.  
This portfolio is a reflection of my work, creativity, and dedication towards continuous learning.  

I believe in building projects that **solve real-world problems** while also exploring the cutting edge of technology like **Agentic AI** and **Generative AI**.

---

## Features
- 3D hero: the Nibras flame as a lit object that follows the pointer, with a scroll flight through its seam
- Pinned project showcase where every project has its own light, plus a detail view for each
- Contact form with validation, rate limiting, MongoDB storage and email through Resend
- Lighter 3D scene on phones, a still version for reduced motion, and a drawn fallback without WebGL
- Keyboard accessible, with SEO metadata, sitemap and structured data

---

## Tech Stack
- **Next.js 14 (App Router) + TypeScript**
- **Tailwind CSS 4** and **shadcn/ui**
- **Three.js, React Three Fiber and Drei** for the hero
- **Framer Motion** and **Lenis** for motion and smooth scrolling
- **MongoDB (Mongoose)** and **Resend** for the contact form

Deployed on **Vercel**.

---

## Where things live
| Path | What it holds |
| --- | --- |
| `data/portfolio.ts` | All text, links, projects and skills. Edit content here. |
| `lib/blades.ts` | The logo shape, shared by the SVG mark and the 3D model |
| `components/three/` | Hero scene, materials and particles |
| `components/sections/` | One file per page section |
| `components/site/` | Navigation, scrolling, cursor light |
| `app/globals.css` | Colours, type and showcase layout |

## Run locally
Copy `.env.example` to `.env.local`, fill in the three values, then:

```bash
npm install
npm run dev
```

---

## Future Scopes – Building with AI
I am continuously upgrading my skills to explore the world of **Agentic AI** and **Generative AI**.  
Some of my planned projects include:

1.  **AI Website Builder** – Generate full websites from text prompts  
2.  **Test Case Generator** – Create automated test cases from requirements/code  
3.  **AI Video Generator (from Manim scripts)** – Transform scripts into animated educational videos  
4.  **AI Agent – My Digital Twin** – An AI version of me that introduces my skills and experience  

These projects aim to combine **creativity, automation, and intelligence** to push the boundaries of what AI can achieve.

---

## 🚀 Deployment
This portfolio is deployed with **Vercel**:

```bash
npm install
npm run build
npm run start
```

---

## Conclusion
Nibras is not just a portfolio, it’s a guiding light that represents my journey so far and where I aim to go next.
With strong foundations in MERN, Next.js, and modern web dev, my next step is to bring AI-driven applications to life.
