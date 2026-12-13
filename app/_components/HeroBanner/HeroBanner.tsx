import { FC, ReactElement } from "react";

import Image from "next/image";

import heroBannerDesktop from "@/app/_components/HeroBanner/assets/heroBannerDesktop.png";

import styles from "./HeroBanner.module.css";

/*
  <Image> is a normal <img> plus a build step. A plain <img src="/hero.png">
  sends the file as saved, and the browser only learns its size after the
  download, so the page jumps. That jump is layout shift.

  The static import above is not a URL. At build time Next opens the PNG and
  records its real width, height, and a tiny blurred copy (blurDataURL).
  The browser reserves that shape immediately, so text below does not move
  when the photo arrives. placeholder="blur" shows that tiny copy until then.
  A string src or a remote URL cannot be measured at build time, so width,
  height, and blurDataURL would have to be passed by hand.

  fill stretches the image to its parent. The parent needs position: relative
  and a real height. The <img> itself is position: absolute.

  Next does not send the PNG. It offers the same picture at several widths
  (srcset): 640, 750, 828, 1080, 1200, 1920, 2048, 3840. The browser picks
  one from the screen width and pixel density. A 2x phone does not download
  the 3840 file. Each width is encoded on first request, then cached.
  The PNG on disk stays as it is.

  q=75 is the compression. The picture is resized, then saved in a lossy
  format that drops detail people barely see. 75 is the only quality allowed
  unless images.qualities is expanded in next.config.ts.

  Default output format is WebP. The browser's Accept header decides:
  WebP if it can decode WebP, otherwise the original PNG. AVIF is smaller
  but off until next.config.ts sets formats: ['image/avif', 'image/webp'].
  Animated images stay in their original format.
*/

/*
  Building the page ahead of time does not turn off <Image>.
  The HTML only stores a link like /_next/image?w=1080&q=75.
  When the browser asks for that link, `next optimises that image on the server using the Vercel Image Optimization API. That work happens on request, not while the
  page is being generated. It also works off Vercel, because Next itself
  does the resizing.

  It stops working only if you set output: 'export'. That build is just
  files, with no Nodejs server to answer /_next/image. Then set
  images.unoptimized: true. <Image> still holds the space on the page,
  but the browser gets the original PNG.
*/

export const HeroBanner: FC = (): ReactElement => {
  return <Image src={heroBannerDesktop} alt="Hero Banner" className={styles.heroBanner} placeholder="blur" preload quality={50} />;
};
