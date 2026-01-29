# FOSA Website

A minimalist website for the Foundation for the Protection of Artistic Freedom (FOSA), built with Next.js, Tailwind CSS, and Framer Motion.

## Features

*   **Bilingual Support:** English (EN) and Polish (PL) toggle.
*   **Minimalist Design:** Gallery-inspired aesthetic with white background and stark typography.
*   **Responsive:** Optimized for mobile and desktop.
*   **Animations:** Subtle entrance animations using Framer Motion.

## Getting Started

1.  Navigate to the project directory:
    ```bash
    cd web
    ```

2.  Install dependencies:
    ```bash
    npm install
    ```

3.  Run the development server:
    ```bash
    npm run dev
    ```

4.  Open [http://localhost:3000](http://localhost:3000) with your browser.

## Customization

*   **Content:** Edit text in `web/constants/content.ts`.
*   **Colors:** Update `--fosa-blue` in `web/app/globals.css`.
*   **Logo:** Replace `web/public/logo.png`.

## Deployment

Build the application for production:

```bash
npm run build
```