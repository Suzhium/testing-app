# Home Page Components

This directory contains components that are specific to the home page (`app/page.tsx`). These components are designed to be used exclusively by the home page and are not intended to be reused across other pages or features.

## Classification of Components

### 1. Home Page-Specific Components
Components that are specific to the home page but may be reusable across different sections of the home page.

- **Examples**: `HeroSection.tsx`, `FeaturedContent.tsx`, `Testimonials.tsx`

### 2. What Not to Include
- **App-Wide Reusable Components**: These should be placed in the `~/components` directory.
- **Feature-Specific Components**: These should go into their respective feature/module directories.
- **Page-Specific Components for Other Pages**: These should be placed in the directory of the page they belong to.

By following this structure, the `app/components` directory remains focused on home page-specific components, while app-wide reusable components are organized in the `~/components` directory.