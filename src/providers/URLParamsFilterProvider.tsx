"use client";

import { FilterContext } from "@/contexts/FilterContext";
import { FetchParams, IFilterService } from "@/types";
import { useRouter, useSearchParams } from "next/navigation";
import { PropsWithChildren, useCallback, useMemo } from "react";

interface URLParamsFilterProviderProps extends PropsWithChildren {
  // onFilterChange?: (filters: FetchParams) => void;
  initialFilters?: FetchParams;
}

export const URLParamsFilterProvider = ({
  children,
  initialFilters,
}: URLParamsFilterProviderProps) => {
  const searchParams = useSearchParams();
  const router = useRouter();

  const createQueryString = useCallback((params: FetchParams) => {
    const query = new URLSearchParams();

    Object.entries(params).forEach(([key, value]) => {
      if (Array.isArray(value)) {
        value.forEach((v) => query.append(key, String(v)));
      } else {
        query.set(key, String(value));
      }
    });

    return query.toString();
  }, []);

  const filterService = useMemo(() => {
    const service: IFilterService = {
      getCurrentFilters: () => {
        const params = Object.fromEntries(searchParams.entries());
        let categoryList = searchParams.getAll("categoryList");
        categoryList = [...new Set(categoryList)];

        return {
          page: params.page ? Number(params.page) : initialFilters?.page ?? 1,
          perPage: params.perPage
            ? Number(params.perPage)
            : initialFilters?.perPage ?? 10,
          search: params.search ?? initialFilters?.search ?? "",
          categoryList: categoryList.length
            ? categoryList
            : initialFilters?.categoryList ?? [],
        };
      },
      setFilters: (state: Partial<FetchParams>) => {
        const newFilters = { ...service.getCurrentFilters(), ...state };
        const queryString = createQueryString(newFilters);
        // console.log("setFilters", newFilters, queryString);
        router.replace(`?${queryString}`);
      },
    };

    return service;
  }, [searchParams, createQueryString, router, initialFilters]);

  return (
    <FilterContext.Provider value={{ filterService }}>
      {children}
    </FilterContext.Provider>
  );
};
