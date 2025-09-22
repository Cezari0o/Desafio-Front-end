import {
  Category,
  FetchParams,
  ICategoryService,
  IFilterService,
  IProductService,
  Product,
} from "@/types";
import axios, { AxiosInstance } from "axios";

interface DummyJsonProductResponse {
  products: Product[];
  total: number;
  skip: number;
  limit: number;
}

const dummyJSONAxiosInstance = axios.create({
  baseURL: "https://dummyjson.com",
  headers: {
    Accept: "application/json",
  },
});

export class DummyJsonProductService implements IProductService {
  private dummyJSONAxiosInstance: AxiosInstance;

  constructor() {
    this.dummyJSONAxiosInstance = dummyJSONAxiosInstance;
  }

  async getProduct(id: number) {
    const res = await this.dummyJSONAxiosInstance.get(`/products/${id}`);

    return res.data as Product;
  }

  async getProductList(params?: Partial<FetchParams>) {
    const filterParams = {
      page: params?.page ?? 1,
      perPage: params?.perPage ?? 10,
      search: params?.search ?? "",
      categoryList: params?.categoryList ?? [],
    };

    const queryList = filterParams.categoryList.map((category) => {
      return async () =>
        this.dummyJSONAxiosInstance.get<DummyJsonProductResponse>(
          `/products/category/${category}`,
          {
            params: {
              limit: filterParams.perPage,
              skip: (filterParams.page - 1) * filterParams.perPage,
              q: filterParams.search || undefined,
            },
          }
        );
    });

    console.log("queryList", queryList, filterParams);

    if (queryList.length > 0) {
      const resList = await Promise.all(queryList.map((fn) => fn()));
      const allProducts = resList.flatMap((res) => res.data.products);
      const uniqueProductsMap = new Map<number, Product>();
      allProducts.forEach((product) => {
        uniqueProductsMap.set(product.id, product);
      });
      const uniqueProducts = Array.from(uniqueProductsMap.values());
      const paginatedProducts = uniqueProducts.slice(0, filterParams.perPage);
      return {
        empty: paginatedProducts.length === 0,
        data: paginatedProducts,
        page: filterParams.page,
        perPage: filterParams.perPage,
        total: uniqueProducts.length,
        pages: Math.ceil(uniqueProducts.length / filterParams.perPage),
      };
    } else {
      const res =
        await this.dummyJSONAxiosInstance.get<DummyJsonProductResponse>(
          `/products/search`,
          {
            params: {
              limit: filterParams.perPage,
              skip: (filterParams.page - 1) * filterParams.perPage,
              q: filterParams.search || undefined,
            },
          }
        );

      const data = res.data;

      return {
        empty: data.products.length === 0,
        data: data.products,
        page: filterParams.page,
        perPage: filterParams.perPage,
        total: data.total,
        pages: Math.ceil(data.total / filterParams.perPage),
      };
    }
  }
}

export class DummyJsonCategoryService implements ICategoryService {
  private dummyJSONAxiosInstance: AxiosInstance;

  constructor() {
    this.dummyJSONAxiosInstance = dummyJSONAxiosInstance;
  }

  async getCategoryList(params?: Partial<FetchParams>) {
    const res = await this.dummyJSONAxiosInstance.get<
      { slug: string; name: string; url: string }[]
    >(`/products/categories`);

    const categoryList = res.data.map((cat) => ({
      id: cat.slug,
      name: cat.name,
    }));

    return {
      empty: categoryList.length === 0,
      data: categoryList,
      page: 1,
      perPage: categoryList.length,
      total: categoryList.length,
      pages: 1,
    };
  }

  async getCategory(id: Category["id"]) {
    const res = await this.getCategoryList();
    const category = res.data.find((cat) => cat.id === id);
    if (!category) {
      throw new Error("Category not found");
    }
    return category;
  }
}

export class URLSearchParamsFilterService implements IFilterService {
  private query: FetchParams;

  constructor(
    searchParams: { [key: string]: string | string[] | undefined } | undefined
  ) {
    const categoryList = searchParams?.["categoryList"]
      ? Array.isArray(searchParams?.["categoryList"])
        ? searchParams?.["categoryList"]
        : [searchParams?.["categoryList"]]
      : [];

    this.query = {
      categoryList: categoryList,

      page: searchParams?.["page"] ? Number(searchParams?.["page"]) : 1,
      perPage: searchParams?.["perPage"]
        ? Number(searchParams?.["perPage"])
        : 10,
      search: (searchParams?.["search"] as string) ?? "",
    };
  }

  getCurrentFilters() {
    return this.query;
  }

  setFilters(state: Partial<FetchParams>) {
    this.query = { ...this.query, ...state };
  }
}
