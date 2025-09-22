import { ICategoryService, IProductService } from "@/types";
import { DummyJsonCategoryService, DummyJsonProductService } from "@/lib/data";

export const productService: IProductService = new DummyJsonProductService();
export const categoryService: ICategoryService = new DummyJsonCategoryService();
