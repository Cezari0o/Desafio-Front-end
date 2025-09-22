import { FetchParams } from "@/types";
import { useContext } from "react";
import { FilterContext } from "@/contexts/FilterContext";

export interface FilterConfigProps {
  filters: FetchParams;
  changeFilters: (
    state: Partial<FetchParams> | ((prev: FetchParams) => Partial<FetchParams>)
  ) => void;
}

export const useFilter = (): FilterConfigProps => {
  const context = useContext(FilterContext);

  if (!context) {
    throw new Error("useFilter must be used within a FilterProvider");
  }

  const { filterService } = context;

  const changeFilters = async (
    state: Parameters<FilterConfigProps["changeFilters"]>["0"]
  ) => {
    if (typeof state === "function") {
      const current = filterService.getCurrentFilters();
      const newState = state(await current);
      filterService.setFilters(newState);
    } else {
      filterService.setFilters(state);
    }
  };

  const filters = filterService.getCurrentFilters();

  return { changeFilters, filters };
};
