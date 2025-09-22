"use client";

import { IFilterService } from "@/types";
import { createContext } from "react";

interface FilterContextProps {
  filterService: IFilterService;
}

export const FilterContext =
  createContext<FilterContextProps | null>(null);
