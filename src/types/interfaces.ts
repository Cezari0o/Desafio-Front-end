import { Product, Category, FetchParams } from "@/types";

export interface IListResponse<T = any> {
  data: T[];
  page: number;
  pages: number;
  perPage: number;
  total: number;
  empty: boolean;
}

export interface IProductService {
  getProductList: (
    params?: Partial<FetchParams>
  ) => Promise<IListResponse<Product>>;
  getProduct: (id: Product["id"]) => Promise<Product>;
}

export interface ICategoryService {
  getCategoryList: (
    params?: Partial<FetchParams>
  ) => Promise<IListResponse<Category>>;
  getCategory: (id: Category["id"]) => Promise<Category>;
}

export interface IFilterService {
  setFilters: (state: Partial<FetchParams>) => void;
  getCurrentFilters: () => FetchParams;

  // setCategories: (ids: Category["id"][]) => void;
  // setPage: (page: number) => void;
  // setSearch: (search: string) => void;
  // setPerPage: (perPage: number) => void;

  // getAvailableCategories: () => Promise<Category[]>;
  // getCurrentCategories: () => Category["id"][];
  // getCurrentPage: () => number;
  // getCurrentSearch: () => string;
  // getCurrentPerPage: () => number;

  // getAvailableBrands?: () => Promise<string[]>;
  // getPriceRange?: () => Promise<{ min: number; max: number }>;
}
