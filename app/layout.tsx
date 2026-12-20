import type { FC, PropsWithChildren, ReactElement } from "react";
import type { Metadata } from "next";
import { Poppins } from "next/font/google";

import { Cart } from "@/app/_components/Cart/Cart";
import { Navigation } from "@/app/_components/Navigation/Navigation";
import { RootLayoutProvider } from "@/app/_context/RootLayoutProvider";

import "@/app/_styles/styles.css";

/* @ is path alising that indicates the project root which is a convention kept inside tsConfig.json */

/*
  A folder starting with _ is private: Next ignores it for routing, so even a
  page.tsx inside it is not a URL. Without the _, a page.tsx in that folder becomes a public route.
*/

/* 
  This is the entry point for the application and it wraps every page as a children.
  It must include html and body tags.

  Next.js App Router builds a nested route tree from the `app/` folder structure.
  Each `layout.tsx` wraps the UI of its descendant route segments via `children`.
  Inner segments don't need their own layout; if none exists, their `page.tsx`
  (or deeper nested layout/page) becomes the parent's `children`.

                 URL
                  │
                  ▼
          /dashboard/settings
                  │
                  ▼
        ┌────────────────────┐
        │    Route Tree      │
        │                    │
        │ Root               │
        │  └─ Dashboard      │
        │      └─ Settings   │
        └────────────────────┘
                  │
                  ▼
        React component tree
                  │
                  ▼

       <RootLayout>
          <DashboardLayout>
             <SettingsPage />
          </DashboardLayout>
       </RootLayout>

*/

/*
  The export must be named exactly `metadata`. Next reads it and turns
  `title` and `description` into the <title> and <meta name="description">
  tags in the page head. You do not write those tags yourself.

  `template` is the pattern for every child page that sets its own title.
  `%s` is replaced by that title, so the About page's "About" becomes
  "About : Impossible is Nothing".

  `default` is used when a page sets no title of its own, which is the home page.
  `description` is the summary search engines and link previews read.
*/

export const metadata: Metadata = {
  title: {
    template: "%s : Impossible is Nothing" /* %s will be replaced with the title of the page */,
    default: "Impossible is Nothing",
  },
  description: "Impossible is Nothing -- Modern E-commerce Store",
};

/*
  next/font/google does not ship the font files inside node_modules.
  It only knows the font's name, weights, and download URL.

  On `next dev` or `next build`, Next downloads the weights and subsets
  listed below (here: latin, 400–700) and saves them in `.next`.
  The browser then loads Poppins from this app, not from Google.

  className on <body> applies that font to the whole page.
  next/font/local is the same idea for a .woff2 file you put in the repo yourself.
*/

const fontName = Poppins({
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

const RootLayout: FC<PropsWithChildren> = ({ children }): ReactElement => {
  return (
    <html lang="en">
      <body className={fontName.className}>
        <RootLayoutProvider>
          <Navigation />
          <main>
            {children} <Cart />
          </main>
        </RootLayoutProvider>
      </body>
    </html>
  );
};

export default RootLayout;
