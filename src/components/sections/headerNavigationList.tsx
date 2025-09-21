"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";

interface Page {
  title: string;
  href: string;
  current: boolean;
}

interface HeaderNavigationListProps {
  pageInfoList: Page[];
}

export const HeaderNavigationList = ({
  pageInfoList,
}: HeaderNavigationListProps) => {
  return (
    <nav className="ml-0 md:ml-10 flex items-center">
      <ul className="flex gap-1 items-center" role="presentation">
        {pageInfoList.map((page) => (
          <Button
            asChild
            variant={page.current ? "secondary" : "ghost"}
            key={page.href}
          >
            <li>
              <Link href={page.href}>{page.title}</Link>
            </li>
          </Button>
        ))}
      </ul>
    </nav>
  );
};
