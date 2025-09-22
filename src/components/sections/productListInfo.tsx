import { productService } from "@/lib/config";
import { URLSearchParamsFilterService } from "@/lib/data";

export const ProdutListInfo = async (props: PageProps<"/">) => {
  const params = await props.searchParams;
  const queryService = new URLSearchParamsFilterService(params);

  const productData = await productService.getProductList(
    queryService.getCurrentFilters()
  );

  return (
    <span className="font-semibold p-2">
      Mostrando {productData.data.length} resultados do total de{" "}
      {productData.total}
    </span>
  );
};
