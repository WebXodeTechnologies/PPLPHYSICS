# PPL Physics — Official Web Platform

> Concept-focused **NEET, JEE Main & JEE Advanced Physics** coaching platform based in Nallipalayam, Namakkal, Tamil Nadu — founded by **Lakshman Reddy (PPL Sir)**.

![Next.js](https://img.shields.io/badge/Next.js-App_Router-black?logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-Strict-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-Modern_UI-38B2AC?logo=tailwind-css&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-Containerized-2496ED?logo=docker&logoColor=white)
![GitHub Actions](https://img.shields.io/badge/CI%2FCD-GitHub_Actions-2088FF?logo=github-actions&logoColor=white)

---

## Project Overview

The **PPL Physics** web platform is a modern, SEO-optimized educational website built to showcase coaching programs for **Class 11, Class 12, and Repeater** students, publish exam preparation guides, and handle admissions enquiries seamlessly.

- **Brand:** PPL Physics
- **Owner / Founder:** Lakshman Reddy (PPL Sir)
- **Location:** Nallipalayam, Namakkal, Tamil Nadu, India
- **Live Domain:** [https://pplphysics.com](https://pplphysics.com)
- **Staging:** [https://pplphysics.vercel.app](https://pplphysics.vercel.app)
- **Designed & Engineered by:** **AKASH S M** — **Webxode Technologies**

---

## Key Features

- **SSR & Static Generation (Next.js App Router):** Fast server-rendered and statically generated routes (`generateStaticParams`) for optimal performance and crawlability.
- **Technical & On-Page SEO:**
  - Unique, non-duplicated `<title>` templates and meta descriptions per route.
  - Explicit canonical URLs, Open Graph, and Twitter Card metadata with preserved preview images.
  - Structured data (JSON-LD) including `EducationalOrganization`, `Person`, `WebSite`, `Course`, `Blog`, `BlogPosting`, and `BreadcrumbList` schemas.
  - Dynamic `sitemap.xml` and `robots.txt` configuration.
- **Admissions & Enquiry Flow:** Interactive contact form integrated with SMTP email delivery (`pplphysics@gmail.com`) and responsive toast notifications.
- **Educational Blog Hub:** Category-filtered preparation guides with dedicated article routes, reading time, callouts, and internal links to relevant courses.
- **Analytics & Tracking:** Environment-gated **Google Analytics 4 (GA4)** and **Google Tag Manager (GTM)** integration.
- **Brand-Safe Legal Pages:** Dedicated `/privacy-policy` and `/terms-of-service` routes.
- **Accessibility & UX:** Smooth scrolling (`Lenis`), reduced-motion support (`Framer Motion`), semantic HTML landmarks, and keyboard-friendly skip links.

---

## Tech Stack

| Layer                | Technology                                           |
| :------------------- | :--------------------------------------------------- |
| **Framework**        | Next.js (App Router, SSR / SSG)                      |
| **Language**         | TypeScript                                           |
| **Styling**          | Tailwind CSS, Plus Jakarta Sans (`next/font/google`) |
| **Animations**       | Framer Motion, Lenis Smooth Scroll                   |
| **Icons & UI**       | Lucide React, React Icons, React Hot Toast           |
| **Analytics**        | `@next/third-parties/google` (GA4 & GTM)             |
| **Containerization** | Docker                                               |
| **CI/CD**            | GitHub Actions                                       |
| **Hosting**          | Vercel                                               |

---

## Routes

| Route               | Description                                                         |
| :------------------ | :------------------------------------------------------------------ |
| `/`                 | Homepage (Hero, Highlights, Founder, Courses, Methodology, Contact) |
| `/about`            | About PPL Physics, teaching journey, mission/vision, and milestones |
| `/courses`          | NEET, JEE Main & JEE Advanced course overview and schedule matrix   |
| `/courses/[slug]`   | Dynamic course detail pages with `Course` & `BreadcrumbList` schema |
| `/blog`             | Physics preparation blog hub and exam guides                        |
| `/blog/[slug]`      | Individual blog articles with `BlogPosting` schema                  |
| `/contact`          | Admissions desk, guidance call booking, and enquiry form            |
| `/privacy-policy`   | Student & parent enquiry privacy policy                             |
| `/terms-of-service` | Terms of service, classroom conduct, and IP guidelines              |

---

## Getting Started (Local Development)

1. **Clone the repository**

   git clone [https://github.com/](https://github.com/)<your-username>/<repo-name>.git
   cd <repo-name>

2. **Install dependencies**

   npm install

3. **Run the development server**

   npm run dev

   Open http://localhost:3000 in your browser.

4. **Quality & Build Checks**

   npm run typecheck
   npm run lint
   npm run build
   npm run start

---

## Environment Variables

Create a `.env.local` file in the root directory:

    NEXT_PUBLIC_SITE_URL=[https://pplphysics.com](https://pplphysics.com)
    NEXT_PUBLIC_GA_ID=G-8Z506DMNFC
    NEXT_PUBLIC_GTM_ID=your_gtm_container_id
    SMTP_USER=pplphysics@gmail.com
    SMTP_PASS=your_app_password

---

## Docker Support

Build and run the containerized production app locally:

    # Build the Docker image
    docker build -t ppl-physics .

    # Run the container
    docker run -p 3000:3000 --env-file .env.local ppl-physics

---

## CI/CD Workflows (GitHub Actions)

This repository uses **GitHub Actions** to automate code quality checks and build validation on every push and pull request:

- **Type Checking:** Verifies TypeScript safety (`npm run typecheck`).
- **Linting:** Enforces code quality and Next.js best practices (`npm run lint`).
- **Production Build Verification:** Confirms SSR/SSG routes compile cleanly (`npm run build`).
- **Deployment:** Automated preview and production deployments via Vercel.

---

## Project Credits

- **Developer:** **AKASH S M**
- **Company:** **Webxode Technologies**
- **Client / Brand:** **PPL Physics**
- **Owner:** **Lakshman Reddy (PPL Sir)**

---

## License

This project and all brand assets, content, and study materials belong to **PPL Physics / Lakshman Reddy (PPL Sir)**. Application code is engineered and maintained by **Webxode Technologies**. All rights reserved.
