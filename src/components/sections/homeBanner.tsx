"use client";

import clsx from "clsx";
import Image from "next/image";
import Link from "next/link";
import { ComponentProps } from "react";

export interface HomeBannerProps {
  href?: string;
  /**
   * Descricao do banner, para leitores de tela
   */
  description: string;
  bannerSrc: ComponentProps<typeof Image>["src"];
}

export const HomeBanner = ({
  description,
  href = "",
  bannerSrc,
}: HomeBannerProps) => {
  const commonClassName = clsx("w-full h-[40vh] relative");
  const banner = <Image fill alt={description} src={bannerSrc} />;

  if (!href) {
    return (
      <div className={commonClassName} aria-label={description}>
        {banner}
      </div>
    );
  }

  return (
    <Link
      tabIndex={0}
      href={href}
      className={commonClassName}
      aria-label={description}
    >
      {banner}
    </Link>
  );
};
