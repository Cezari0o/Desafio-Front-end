"use client";
import { useFilter } from "@/lib/hooks";
import { PaginationItem, PaginationLink } from "../ui";

export const PageItem = ({ page }: { page: number }) => {
  const { changeFilters, filters } = useFilter();

  return (
    <PaginationItem key={page}>
      <PaginationLink
        isActive={filters.page === page}
        onClick={() => changeFilters((prev) => ({ ...prev, page }))}
      >
        {page}
      </PaginationLink>
    </PaginationItem>
  );
};
