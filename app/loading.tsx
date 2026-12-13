import { Loader } from "@/app/_components/Loader/Loader";

/*
 * Next.js automatically places this loading UI inside a
 * Suspense boundary for this route segment.
 *
 *              Route Segment
 *                    │
 *             ┌──────┴──────┐
 *             │   Suspense  │
 *             └──────┬──────┘
 *                    │
 *          ┌─────────┴─────────┐
 *          │                   │
 *       Loading              Ready
 *          │                   │
 *          ▼                   ▼
 *     loading.js             page.js
 *      fallback             content
 *
 * While the Server Component tree is rendering, the fallback
 * can be shown. Once ready, Next.js streams/reveals the
 * actual page content.
 */

/*
  Next turns this file into <Suspense fallback={...}> around this segment's
  page. It does not wrap the layout in this same folder.

  app/loading.tsx  -> fallback while app/page.tsx waits (the whole home page).
  app/cart/loading.tsx -> fallback while cart/page.tsx waits.
  "Cart Layout" stays visible because cart/layout.tsx is outside that Suspense.

  The server sends the layout + this fallback first, then streams the finished
  page in when the await (fetch) resolves. The browser swaps
  "loading" for the real content. That is Suspense streaming.
*/

/*
  On the first load, app/page.tsx is the thing that suspends (a child awaits,
  like NewArrivals). This loading.tsx file does not suspend. Next uses it as
  the Suspense fallback so it can paint immediately.

  While that await is in flight, Suspense's own children look like this:

      Suspense
        ├─ Activity (mode "hidden")
        │    └─ the page that suspended
        └─ fallback  ← this loading.tsx, the part you see

  Activity is the internal node that holds the suspended tree. The fallback
  is its sibling, not its child. When the promise resolves, React toggles
  the Activity to visible and removes the fallback. Another await later
  toggles it back.
*/

const Loading = () => {
  return <Loader />;
};

export default Loading;
