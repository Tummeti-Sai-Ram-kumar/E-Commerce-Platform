"use client";

import type { FC, ReactElement } from "react";
import { useState } from "react";
import Image, { type ImageProps } from "next/image";

import { Loader } from "@/app/_components/Loader/Loader";

import styles from "./ImageWithLoader.module.css";

export const ImageWithLoader: FC<ImageProps> = ({
  src,
  alt,
  fill,
  className,
  sizes,
  priority,
  placeholder,
  blurDataURL,
  width,
  height,
}): ReactElement => {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className={styles.imageWithLoader}>
      {!loaded && (
        <div className={styles.imageWithLoader__overlay} aria-busy="true" aria-label="Loading image">
          <Loader />
        </div>
      )}
      <Image
        src={src}
        alt={alt}
        fill={fill}
        width={width}
        height={height}
        sizes={sizes}
        priority={priority}
        placeholder={placeholder}
        blurDataURL={blurDataURL}
        className={className ?? ""}
        onLoad={() => setLoaded(true)}
        onError={() => setLoaded(true)}
      />
    </div>
  );
};
