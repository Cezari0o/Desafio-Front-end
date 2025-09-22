import { productService } from "@/lib/config";
import { ProductCard } from "@/components/sections";
import { URLSearchParamsFilterService } from "@/lib/data";

export interface ProductListProps {}

export const ProductList = async ({
  searchParams,
}: ProductListProps & PageProps<"/">) => {
  const queryService = new URLSearchParamsFilterService(await searchParams);
  const { data: productList, empty } = await productService.getProductList(
    queryService.getCurrentFilters()
  );

  if (empty) {
    return (
      <span role="status" className="font-bold text-3xl text-center p-6">
        Nenhum produto encontrado
      </span>
    );
  }

  return (
    <div className="w-full items-center gap-5 my-3 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
      {productList.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
};
