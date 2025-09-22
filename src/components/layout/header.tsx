"use client";

import Image from "next/image";
import {
  HeaderCart,
  HeaderLoggerUser,
  HeaderNavigationList,
} from "@/components/sections";
import { Avatar, Separator } from "@/components/ui";
import { ComponentProps } from "react";
import { usePathname } from "next/navigation";
import { ShoppingCart } from "lucide-react";
import Link from "next/link";

const navItems: Omit<
  ComponentProps<typeof HeaderNavigationList>["pageInfoList"][number],
  "current"
>[] = [
  {
    href: "/categorias",
    title: "Categorias",
  },
  {
    href: "/marcas",
    title: "Marcas",
  },
  {
    href: "/contato",
    title: "Contato",
  },
  {
    href: "/faq",
    title: "FAQ's",
  },
  {
    href: "/sobre",
    title: "Sobre",
  },
];

export const Header = () => {
  const pathname = usePathname();
  const avatarImg = "https://avatar.iran.liara.run/public";

  return (
    <header className="w-full p-5 px-8 flex align-center border-b-1 border-gray-300">
      <Link href={"/"} className="flex justify-center items-center">
        <Image
          height={50}
          src="/BcodexHub.svg"
          width={200}
          alt="Logotipo BcodexHub"
        />
      </Link>

      <HeaderNavigationList
        pageInfoList={navItems.map((item) => ({
          ...item,
          current: item.href === pathname,
        }))}
      />

      <div className="flex items-center ml-auto gap-2">
        <HeaderCart />

        <Separator orientation="vertical" className="mx-3" />
        <HeaderLoggerUser
          user={{
            avatarImg: avatarImg,
            email: "test@email.com",
            firstName: "Joao",
            lastName: "Silva",
          }}
        />
      </div>
    </header>
  );
};
