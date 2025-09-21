"use client";

import clsx from "clsx";
import Image from "next/image";
import { ComponentProps, PropsWithChildren, ReactNode } from "react";

export interface AvatarProps {
  imgProps?: {
    src: ComponentProps<typeof Image>["src"];
    imgAlt: string;
  };
  icon?: ReactNode;
  onClick?: () => void;
  hasNotification?: boolean;
}

export const Avatar = ({
  icon,
  imgProps,
  hasNotification = false,
  onClick,
}: AvatarProps) => {
  return (
    <div
      onClick={onClick}
      className={clsx(
        "rounded-full bg-orange-200 text-[#551700] flex items-center justify-center size-[60] relative",
        onClick && "cursor-pointer"
      )}
      tabIndex={onClick ? 0 : -1}
    >
      {imgProps ? (
        <Image
          role="presentation"
          src={imgProps.src}
          fill
          alt={imgProps.imgAlt}
          aria-label={imgProps.imgAlt}
          className="object-fill"
        />
      ) : (
        icon
      )}

      {hasNotification && (
        <>
          <i className="bg-red-600 rounded-full size-3 absolute top-0 right-1 animate-bounce opacity-95 border-1 border-white" />
        </>
      )}
    </div>
  );
};
