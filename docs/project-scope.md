# PPL Physics – Project Scope

## 1. Document Purpose

This document defines the approved development scope for the PPL Physics website – Phase 1.

It establishes:

- Pages to be developed.
- Features included in the project.
- Functional requirements.
- Page-level requirements.
- Features explicitly excluded.
- Development boundaries.
- Phase 1 completion criteria.

All developers and AI coding agents must follow this document before implementing new pages or functionality.

## 2. Project Scope Summary

| Item                | Details                           |
| ------------------- | --------------------------------- |
| Project             | PPL Physics Website               |
| Client              | Lakshman Reddy                    |
| Development Company | Safforix Technology               |
| Phase               | Phase 1                           |
| Project Type        | Public-facing educational website |
| Total Pages         | 6                                 |
| Framework           | Next.js                           |
| Language            | TypeScript                        |
| Styling             | Tailwind CSS                      |

## 3. Approved Pages

Only the following six pages are included in Phase 1.

| No. | Page         | Route          | Included |
| --- | ------------ | -------------- | -------- |
| 1   | Home         | `/`            | Yes      |
| 2   | About Us     | `/about`       | Yes      |
| 3   | Services     | `/services`    | Yes      |
| 4   | Blog Listing | `/blog`        | Yes      |
| 5   | Blog Detail  | `/blog/[slug]` | Yes      |
| 6   | Contact Us   | `/contact`     | Yes      |

Do not create additional standalone pages without client approval.

## 4. Page-Level Requirements

### 4.1 Home Page

**Route:** `/`

Required sections:

- Hero section with brand introduction and primary CTA.
- PPL Physics introduction.
- Courses overview.
- Teaching methodology.
- Available learning modes.
- Founder introduction.
- Student achievements.
- Why choose PPL Physics.
- Latest blog articles.
- Contact or enquiry CTA.

Requirements:

- Communicate the brand and its teaching focus clearly.
- Make NEET and JEE coaching offerings easy to understand.
- Provide navigation to relevant internal pages.
- Use the approved brand content and design system.

### 4.2 About Us Page

**Route:** `/about`

Required sections:

- About PPL Physics.
- Founder introduction.
- Founder teaching experience.
- Teaching philosophy.
- Teaching methodology.
- Relevant student achievements.
- CTA to contact PPL Physics.

Requirements:

- Present founder information using approved content.
- Maintain a professional and credible academic tone.
- Do not invent additional qualifications or experience.

### 4.3 Services Page

**Route:** `/services`

Required course sections:

1. NEET Physics
2. JEE Main Physics
3. JEE Advanced Physics

Required supporting sections:

- Course introduction.
- Teaching approach.
- Learning modes.
- Course-related CTA.

Learning modes to present:

- Online Live Teaching.
- Online Recorded Video Courses.
- Offline Classroom Coaching.

Requirements:

- Clearly distinguish the three learning modes.
- Explain the coaching offerings using approved content.
- Do not create course purchasing or enrolment functionality.

### 4.4 Blog Listing Page

**Route:** `/blog`

Required functionality:

- Display available blog articles.
- Show article title.
- Show article summary or excerpt.
- Show featured image when available.
- Show publication date when available.
- Provide a link to each article.
- Navigate to the corresponding blog detail page.

Requirements:

- Use a reusable blog card component.
- Keep the layout responsive.
- Handle an empty blog state gracefully.
- Do not invent blog articles or keywords.
- Blog content will be supplied by the client.

### 4.5 Blog Detail Page

**Route:** `/blog/[slug]`

Required functionality:

- Load an article using its slug.
- Display article title.
- Display article content.
- Display featured image when available.
- Display publication information when available.
- Provide navigation back to the blog listing.
- Display a proper not-found state for invalid slugs.

Requirements:

- Use a reusable article layout.
- Support readable headings, paragraphs, lists and images.
- Include appropriate page metadata.
- Keep article content separate from presentation logic.

The content source or CMS implementation can be decided separately. Do not create an admin panel as part of this page.

### 4.6 Contact Us Page

**Route:** `/contact`

Required sections:

- Contact introduction.
- Contact information.
- Enquiry form.
- Location or address section when details are supplied.
- Social media links when supplied.

Form fields may include:

- Student or parent name.
- Email address.
- Phone number.
- Course interest.
- Message.

Requirements:

- Validate required fields.
- Display appropriate validation feedback.
- Display success or error feedback after submission.
- Do not invent phone numbers, email addresses or physical addresses.
- Do not claim that a form sends messages unless a working submission mechanism has been implemented and tested.

The actual form delivery method and required environment configuration must be confirmed before enabling production submissions.

## 5. Shared Website Components

The following shared components are included:

### Layout Components

- Site header.
- Navigation menu.
- Mobile navigation.
- Site footer.
- Main content container.

### Common UI Components

- Primary button.
- Secondary button.
- Section heading.
- Course card.
- Blog card.
- Achievement item or card.
- CTA section.
- Image component or wrapper where useful.

Requirements:

- Avoid unnecessary duplicate components.
- Reuse shared components across pages.
- Keep styling consistent.
- Use accessible interactive elements.

## 6. Functional Requirements

Phase 1 must support:

- Navigation between all six approved pages.
- Responsive mobile navigation.
- Working internal links.
- Blog listing to detail navigation.
- Dynamic blog slug handling.
- Invalid blog slug handling.
- Contact form validation.
- Functional contact submission once the delivery method is configured.
- External social links when real URLs are supplied.
- Basic SEO metadata.
- Custom 404 page.

## 7. Responsive Requirements

The website must work across:

- Desktop screens.
- Laptop screens.
- Tablets.
- Mobile phones.

Requirements:

- No horizontal overflow.
- Readable typography on smaller screens.
- Responsive images.
- Appropriate spacing and section stacking.
- Touch-friendly navigation and buttons.
- Consistent layouts across supported screen sizes.

## 8. SEO Requirements

Basic SEO implementation is included in Phase 1.

Requirements:

- Unique page title and description.
- Semantic HTML structure.
- Correct heading hierarchy.
- Search-friendly URLs.
- Internal linking.
- Descriptive image alt text.
- Image optimization.
- Appropriate metadata.
- Social sharing metadata where applicable.

Advanced SEO strategy, keyword research and structured data details will follow `docs/seo-strategy.md` when available.

## 9. Content Requirements

All website content must follow:

`docs/approved-content.md`

Rules:

- Do not generate unsupported business claims.
- Do not invent testimonials or student names.
- Do not invent examination results or rankings.
- Do not invent founder qualifications.
- Use placeholders for missing client information.
- Use authentic images supplied by the client wherever possible.
- Blog articles and keywords will be provided later.

Claims that require supporting evidence must be verified before publication.

## 10. Design Requirements

All pages must follow:

`docs/design-system.md`

Key requirements:

- Primary navy: `#061E46`
- White: `#FFFFFF`
- Gold: `#D99A18`
- Consistent typography.
- Consistent spacing.
- Responsive layouts.
- Reusable design components.
- Professional academic appearance.

Do not introduce unrelated colour palettes or inconsistent visual styles.

## 11. Explicitly Out of Scope

The following are not included in Phase 1:

### Authentication and Student Management

- Student registration.
- Login and logout.
- Student dashboard.
- User profiles.
- Student progress tracking.

### LMS and Course Management

- LMS functionality.
- Online course player.
- Recorded video streaming platform.
- Live video streaming implementation.
- Course enrolment system.
- Course subscriptions.
- Course purchase functionality.

### Payments

- Payment gateway.
- Online fee collection.
- Subscription billing.
- Invoices and payment management.

### Administration

- Admin dashboard.
- Blog management dashboard.
- Course management dashboard.
- Student management.
- Teacher management.
- Attendance management.

### Examination Systems

- Online mock tests.
- Online examinations.
- Question bank management.
- Automated evaluation.
- Student performance analytics.

These features require separate approval and scope definition.

## 12. Development Boundaries

All developers and AI agents must follow these rules:

1. Build only the six approved pages.
2. Do not add unapproved routes.
3. Do not implement LMS functionality.
4. Do not add authentication or database infrastructure without approval.
5. Do not introduce unnecessary dependencies.
6. Do not redesign the approved brand identity.
7. Do not replace approved content with invented copy.
8. Do not create fake testimonials or achievements.
9. Do not duplicate existing shared components.
10. Inspect the existing codebase before changing files.
11. Follow the existing project folder structure.
12. Ask for clarification when requirements are missing or conflicting.

## 13. Phase 1 Completion Checklist

### Pages

- [ ] Home page completed.
- [ ] About Us page completed.
- [ ] Services page completed.
- [ ] Blog Listing page completed.
- [ ] Blog Detail page completed.
- [ ] Contact Us page completed.

### Shared Components

- [ ] Header completed.
- [ ] Desktop navigation completed.
- [ ] Mobile navigation completed.
- [ ] Footer completed.
- [ ] Reusable buttons and cards completed.
- [ ] Consistent section layouts completed.

### Functionality

- [ ] All internal navigation works.
- [ ] Blog listing links to article details.
- [ ] Dynamic blog slugs work.
- [ ] Invalid blog slugs show a not-found state.
- [ ] Contact form validation works.
- [ ] Contact submission works after configuration.
- [ ] External links work where configured.

### Design and Responsiveness

- [ ] Official brand colours applied.
- [ ] Typography consistent.
- [ ] Desktop layout checked.
- [ ] Tablet layout checked.
- [ ] Mobile layout checked.
- [ ] No horizontal overflow.
- [ ] Images optimized.

### Quality and SEO

- [ ] Page metadata configured.
- [ ] Semantic HTML used.
- [ ] Heading hierarchy checked.
- [ ] Image alt text provided.
- [ ] Internal linking checked.
- [ ] No broken routes.
- [ ] No major console errors.
- [ ] Production build succeeds.

## 14. Scope Change Policy

Any feature or requirement not explicitly included in this document must be treated as an additional request.

Before implementing additional work:

1. Identify the requested change.
2. Check whether it belongs to the approved Phase 1 scope.
3. Explain its impact on development.
4. Obtain approval before expanding the scope.

Do not silently expand Phase 1.

## 15. Final Project Rule

The goal of Phase 1 is to deliver a professional, responsive, SEO-friendly public website for PPL Physics.

Keep the implementation focused, maintainable and aligned with the approved content and design system.

**Build what has been approved. Do not build what has only been imagined for a future phase.**
