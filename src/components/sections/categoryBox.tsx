import { categoryService } from "@/lib/config";
import { CategoryForm } from "@/components/sections";

export const CategoryBox = async () => {
  const categoryList = await categoryService.getCategoryList();

  return <CategoryForm categoryList={categoryList.data} />;
};
