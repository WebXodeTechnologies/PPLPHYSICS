# PPL Physics – Project Overview

## 1. Project Information

| Field               | Details                                      |
| ------------------- | -------------------------------------------- |
| Project Name        | PPL Physics Website                          |
| Brand Name          | PPL PHYSICS                                  |
| Tagline             | FROM CONCEPTS TO RANKS                       |
| Client              | Lakshman Reddy (PPL Sir)                     |
| Development Company | Safforix Technology                          |
| Project Type        | Public-facing educational coaching website   |
| Project Phase       | Phase 1 – Website Development                |
| Primary Audience    | NEET and JEE aspirants, students and parents |

## 2. Project Background

PPL Physics is a Physics coaching brand founded by Lakshman Reddy, popularly known as PPL Sir.

The brand focuses on helping students prepare for competitive entrance examinations through structured Physics teaching, conceptual understanding, detailed theory, problem-solving practice and examination-oriented preparation.

The website will establish PPL Physics's online presence, communicate its teaching approach and experience, showcase its courses and achievements, and provide a way for prospective students and parents to make enquiries.

The website should communicate academic credibility, teaching experience, clarity and trust.

## 3. Project Objectives

The primary objectives of the website are:

1. Establish a professional online presence for PPL Physics.
2. Introduce the founder and his Physics teaching experience.
3. Present NEET and JEE Physics coaching offerings clearly.
4. Explain the available learning modes.
5. Communicate the teaching methodology and preparation approach.
6. Showcase student achievements and academic results.
7. Publish educational articles through a blog.
8. Generate enquiries from students and parents.
9. Build a foundation for future digital expansion, if separately approved.

## 4. Brand and Business Overview

**Brand:** PPL PHYSICS

**Tagline:** FROM CONCEPTS TO RANKS

**Founder:** Lakshman Reddy (PPL Sir)

### Courses Offered

- NEET Physics
- JEE Main Physics
- JEE Advanced Physics

### Learning Modes

- Online Live Teaching
- Online Recorded Video Courses
- Offline Classroom Coaching

### Teaching Approach

PPL Physics focuses on building strong fundamentals and developing students' ability to solve Physics problems systematically.

The teaching process includes:

- Fundamental concepts and detailed theory
- Formulae and their applications
- Illustrative examples
- Level-wise problem-solving practice
- Previous Year Questions (PYQs)
- Chapter-wise revision

Detailed approved brand content, founder information, teaching methodology and achievement claims are maintained in `docs/approved-content.md`.

## 5. Phase 1 – Website Scope

Phase 1 covers the development of a responsive, SEO-friendly public-facing website with six pages.

| Page         | Route          | Purpose                                                  |
| ------------ | -------------- | -------------------------------------------------------- |
| Home         | `/`            | Introduce PPL Physics and communicate its value          |
| About Us     | `/about`       | Present the founder, experience and teaching philosophy  |
| Services     | `/services`    | Explain NEET, JEE Main and JEE Advanced Physics coaching |
| Blog Listing | `/blog`        | Display educational articles                             |
| Blog Detail  | `/blog/[slug]` | Display an individual blog article                       |
| Contact Us   | `/contact`     | Provide contact information and enquiry options          |

### Homepage Sections

The homepage may contain the following sections:

1. Hero section
2. Introduction to PPL Physics
3. Courses offered
4. Teaching methodology
5. Learning modes
6. Founder introduction
7. Student achievements
8. Why choose PPL Physics
9. Blog highlights
10. Contact or enquiry call to action

The final content and wording must follow `docs/approved-content.md`.

### Important Scope Rule

Only the six pages listed above are approved for Phase 1.

Do not independently add pages, major features or new business functionality without client approval.

## 6. Features Included in Phase 1

- Responsive website for desktop, tablet and mobile.
- Navigation header and footer.
- Reusable page sections and UI components.
- Homepage content sections.
- Founder and coaching information.
- Course information for NEET and JEE Physics.
- Learning mode presentation.
- Student achievement presentation.
- Blog listing layout.
- Dynamic blog detail route using slugs.
- Contact information and enquiry interface.
- Basic form validation where applicable.
- SEO-friendly page structure and metadata.
- Internal linking between relevant pages.
- Basic accessibility and performance considerations.
- Custom 404 page.

## 7. Features Not Included in Phase 1

The following features are outside the approved scope:

- Student registration and login.
- Student dashboard.
- Admin dashboard or content management panel.
- Learning Management System (LMS).
- Online video streaming platform.
- Student progress tracking.
- Online examinations or mock test platform.
- Payment gateway and online fee collection.
- Course purchase and subscription management.
- Student attendance management.
- Teacher management system.

These may be considered in future phases only after separate discussion, approval and scope definition.

**Important:** The presence of online live teaching and recorded video courses in the business offering does not mean the Phase 1 website must implement live streaming or a video course platform. The website only needs to present these learning modes.

## 8. Target Audience

### Primary Audience

- Students preparing for NEET.
- Students preparing for JEE Main.
- Students preparing for JEE Advanced.

### Secondary Audience

- Parents researching Physics coaching options.
- Students comparing coaching institutes and teaching approaches.
- Students looking for educational Physics articles and guidance.

### Audience Expectations

Visitors should quickly understand:

- Who teaches at PPL Physics.
- Which examinations the coaching supports.
- What learning modes are available.
- How the teaching methodology works.
- What achievements and experience support the brand.
- How to contact PPL Physics.

## 9. Technology Stack

The project will use the following development stack:

| Technology         | Purpose                                 |
| ------------------ | --------------------------------------- |
| Next.js            | React framework and application routing |
| TypeScript         | Type safety                             |
| React              | Component-based UI development          |
| Tailwind CSS       | Styling and responsive layouts          |
| Lucide React       | Icons                                   |
| Next.js App Router | Page routing and layouts                |

### Development Guidelines

- Use the Next.js App Router.
- Use TypeScript throughout the project.
- Prefer Server Components by default.
- Use Client Components only when browser-side interactivity is required.
- Build reusable components.
- Keep page-specific components inside their respective feature folders.
- Keep shared components inside `src/components/`.
- Separate content and data from presentation where practical.
- Use semantic HTML.
- Follow responsive design principles.
- Avoid unnecessary dependencies.
- Keep the code clean, maintainable and easy to extend.

## 10. Project Architecture

The project follows a simple feature-oriented structure.

```text
src/
├── app/
│   ├── page.tsx
│   ├── about/
│   ├── services/
│   ├── blog/
│   ├── contact/
│   ├── layout.tsx
│   ├── globals.css
│   └── not-found.tsx
│
├── components/
│   ├── ui/
│   ├── layout/
│   └── common/
│
├── features/
│   ├── home/
│   ├── about/
│   ├── services/
│   ├── blog/
│   └── contact/
│
├── lib/
├── config/
├── types/
└── content/
    └── blog/
```

Refer to the actual project folders before creating or moving files. Do not introduce a different architecture without a clear requirement.

## 11. Design Direction

The website should have a modern, premium, minimal and academic visual identity.

### Official Brand Colours

| Colour      | Hex Code  | Usage                 |
| ----------- | --------- | --------------------- |
| Navy Blue   | `#061E46` | Primary brand colour  |
| Pure White  | `#FFFFFF` | Main background       |
| Glossy Gold | `#D99A18` | Accent and CTA colour |

### Visual Principles

- White backgrounds for clean content presentation.
- Navy blue navigation, headings and important sections.
- Gold primary call-to-action buttons and highlights.
- Clear typography and readable content.
- Consistent spacing and alignment.
- Professional educational imagery.
- Responsive layouts across screen sizes.
- Subtle hover effects and transitions.

The complete visual rules, typography, spacing, components and design tokens are documented in `docs/design-system.md`.

## 12. Content and Documentation References

AI agents and developers must use the project documentation as the source of truth.

| Document                   | Responsibility                                           |
| -------------------------- | -------------------------------------------------------- |
| `docs/project-overview.md` | Project background, objectives, scope and technology     |
| `docs/approved-content.md` | Client-provided content and approved website messaging   |
| `docs/design-system.md`    | Brand colours, typography, UI rules and visual direction |
| `docs/project-scope.md`    | Detailed Phase 1 deliverables and exclusions             |
| `docs/seo-strategy.md`     | SEO implementation requirements, when created            |

### Documentation Priority

- Use `approved-content.md` for website copy and client claims.
- Use `design-system.md` for visual and UI decisions.
- Use `project-scope.md` for deciding whether a feature belongs in Phase 1.
- Use `project-overview.md` for general project context.

If a requirement is unclear or conflicts with an approved document, do not invent a decision. Flag the conflict for review.

## 13. Content and Asset Rules

- Do not invent student names, testimonials, rankings or examination results.
- Do not create unsupported claims about the founder or coaching institute.
- Use client-provided information for achievements and experience.
- Treat claims requiring evidence as pending verification before publication.
- Do not generate fake founder photographs or student photographs.
- Use authentic client-provided images wherever possible.
- Use appropriate placeholders when assets are unavailable.
- Do not invent contact details, addresses, social links or business hours.
- Blog articles and keywords will be supplied by the client later.
- Build blog templates without inventing article content.

## 14. SEO and Performance Direction

The website should be built with search visibility and performance in mind.

General requirements:

- Unique page titles and meta descriptions.
- Semantic heading hierarchy.
- Search-engine-friendly URLs.
- Relevant internal links.
- Descriptive image alt text.
- Optimized images.
- Responsive layouts.
- Fast page loading.
- Proper metadata configuration.
- Structured data where appropriate and supported by verified information.

Detailed keyword research and SEO implementation rules will be documented separately in `docs/seo-strategy.md`.

## 15. Future Expansion

The website should remain maintainable so that future features can be introduced without unnecessarily rewriting the Phase 1 application.

Possible future phases may include:

- Admin dashboard.
- Blog management system.
- Student registration and authentication.
- Student dashboard.
- Online recorded course platform.
- Live class integration.
- Online tests and assessments.
- Payment integration.
- Student progress tracking.

These are future possibilities, not current deliverables. Do not build their infrastructure or UI as part of Phase 1 unless separately approved.

## 16. Instructions for AI Coding Agents

Before implementing any feature:

1. Read this project overview.
2. Read `docs/approved-content.md`.
3. Read `docs/design-system.md`.
4. Check `docs/project-scope.md` when working on features or deliverables.
5. Inspect the existing project structure and code before making changes.
6. Reuse existing components and patterns wherever possible.
7. Follow the established design system.
8. Use only approved content and verified assets.
9. Do not introduce unapproved pages or features.
10. Do not over-engineer the project for hypothetical future requirements.

### Final Development Principle

Build a clean, professional, responsive and SEO-friendly educational website that communicates the PPL Physics brand clearly.

Prioritize the approved Phase 1 requirements, visual consistency, performance, accessibility and maintainable code.

Do not turn this project into an LMS or a complex coaching management platform. Those are separate future projects.
