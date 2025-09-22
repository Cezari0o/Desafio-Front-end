import {
  CategoryBox,
  HomeBanner,
  PaginationList,
  ProductList,
  ProductSearch,
  ProdutListInfo,
} from "@/components/sections";
import { Suspense } from "react";

export default function Home(props: PageProps<"/">) {
  return (
    <div className="flex flex-col">
      <div className="w-full">
        <HomeBanner
          bannerSrc="/home_banner.png"
          description="Todo o site se encontra com 50% de desconto. Compre agora!"
        />
      </div>

      <div className="flex gap-5 container mx-5 md:mx-auto my-5 md:flex-row flex-col">
        <Suspense fallback={<span>Carregando categorias...</span>}>
          <div className="w-full md:w-64">
            <CategoryBox />
          </div>
        </Suspense>

        <div className="flex-1 w-full">
          <div className="flex justify-between items-center gap-3">
            <Suspense fallback={<span>Carregando informações...</span>}>
              <ProdutListInfo {...props} />
            </Suspense>
            <ProductSearch />
          </div>

          <Suspense fallback={<span>Carregando lista...</span>}>
            <ProductList {...props} />
          </Suspense>

          <Suspense fallback={<span>Carregando items...</span>}>
            <PaginationList {...props} />
          </Suspense>
        </div>
      </div>
    </div>
  );
}
