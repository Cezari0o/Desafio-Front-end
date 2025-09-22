import {
  Category,
  FetchParams,
  IFilterService,
  IListResponse,
  IProductService,
  Product,
} from "@/types";
import mockProduct from "@/mock/product.json";

export class MockProductService implements IProductService {
  async getProduct(id: Product["id"]) {
    const product = mockProduct;

    return { ...product, thumbnail: product.thumbnail };
  }

  async getProductList(params?: Partial<FetchParams>) {
    const list = await Promise.all(
      Array.from({ length: params?.perPage ?? 10 }).map(async (_, idx) => ({
        ...(await this.getProduct(idx)),
        id: idx + 1,
      }))
    );

    return new Promise<IListResponse<Product>>((res) => {
      setTimeout(
        () =>
          res({
            empty: list.length === 0,
            data: list,
            page: params?.page ?? 1,
            perPage: params?.perPage ?? 1,
            total: list.length,
            pages: 10,
          }),
        1500
      );
    });
  }
}

export class MockFilterService implements IFilterService {
  getCurrentFilters() {
    return {
      page: 1,
      perPage: 10,
      search: "",
      categoryList: [],
    };
  }

  setFilters(state: Partial<FetchParams>) {
    // console.log("setFilters", state);
    return new Promise<void>((res) => setTimeout(() => res(), 500));
  }
}
