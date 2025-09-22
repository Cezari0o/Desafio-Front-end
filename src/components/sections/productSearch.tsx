"use client";

import { useFilter } from "@/lib/hooks";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
import { useDebouncedCallback } from "use-debounce";

export const ProductSearch = () => {
  const {
    filters: { search },
    changeFilters,
  } = useFilter();

  const onChangeSearch = useDebouncedCallback((search: string) => {
    changeFilters((prev) => ({ ...prev, search }));
  }, 400);

  return (
    <Input
      icon={<Search />}
      defaultValue={search}
      // value={search}
      onChange={(e) => onChangeSearch(e.target.value)}
      aria-label="Campo para busca de produtos"
      type="text"
      placeholder="O que procura?"
    />
  );
};
