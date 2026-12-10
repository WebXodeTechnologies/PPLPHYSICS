import type { NavItem } from "@/types";

export const PRIMARY_NAVIGATION: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Blog", href: "/blog" },
  { label: "Contact Us", href: "/contact" },
];

export const HEADER_CTA = {
  label: "Enquire Now",
  href: "/contact",
} as const;
