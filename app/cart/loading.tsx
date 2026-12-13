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

const Loading = () => {
  return <Loader />;
};

export default Loading;
