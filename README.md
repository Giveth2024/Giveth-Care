This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://github.com/vercel/next.js/tree/canary/packages/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.js`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## Cancer Awareness and Support Web Page

This project is a simple web page built using Next.js with the App Router, Tailwind CSS, React, and Axios. The purpose of the web page is to raise awareness about cancer, provide support to those affected, and inspire hope. It includes a landing section with a banner image, a contact form, and a section that fetches real-time inspirational quotes from a public API.

## Project Structure

The project uses a clean and beginner-friendly folder structure. The main files are located in the app folder, with the image placed in the public folder for proper loading. Tailwind CSS is used for styling, ensuring a responsive and modern layout with minimal effort. Axios is used to fetch quotes from the ZenQuotes API.

## The main files include:

layout.js which contains the global layout and metadata including the page title and description

page.js which contains the main content including the landing section, contact form, and quote section

globals.css which imports Tailwind base, components, and utilities

api/quote/route.js which serves as a proxy to fetch quotes from the public API, solving cross-origin issues

Components like Footer.js which contains a modern footer with colored bars and external link credit

## Design and Theme

The design uses a soft red and rose color theme to evoke warmth, hope, and compassion. Red tones are often associated with awareness campaigns and symbolize courage, strength, and love. The background uses a soft rose shade to reduce harsh contrast and make the page easy on the eyes. Text colors use darker rose shades for readability. Buttons and interactive elements use more saturated red or rose tones to draw attention without overwhelming the user.

The layout is modern and simple, with rounded corners, soft shadows, and a centered content structure. The banner image at the top provides a welcoming visual and reinforces the message of hope and community. The colored bars in the footer add a playful and visually appealing accent while keeping the theme consistent.

## Contact Form

The contact form allows users to input their name, email, and a message. Although no backend is required, the form is fully styled and ready for future integration. Focus effects are added to input fields to improve user experience.

## Quotes Section

The quote section fetches real-time inspirational quotes from ZenQuotes API using Axios. A Next.js API route is used as a proxy to bypass CORS restrictions while keeping the frontend-only nature of the project. Users can click a button to load a new quote, and the interface updates dynamically. This section adds interactivity and provides motivational content to visitors.

## Responsiveness

Tailwind CSS ensures that the page is responsive. Flexbox and spacing utilities allow content to adapt to different screen sizes. The design works well on mobile, tablet, and desktop without any additional configuration.

## Footer

The footer contains a short uplifting message, colored accent bars, and a link crediting the source of the icons. The link uses Next.js Link component to adhere to project rules and opens in a new tab for external navigation.

