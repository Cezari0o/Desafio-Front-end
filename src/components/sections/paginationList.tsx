import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui";
import { productService } from "@/lib/config";
import { PageItem } from "./pageItem";
import { URLSearchParamsFilterService } from "@/lib/data";

export const PaginationList = async (props: PageProps<"/">) => {
  const queryService = new URLSearchParamsFilterService(
    await props.searchParams
  );
  const { pages } = await productService.getProductList(
    queryService.getCurrentFilters()
  );

  return (
    <Pagination>
      <PaginationContent>
        <PaginationItem>
          <PaginationPrevious href="#" />
        </PaginationItem>

        {Array.from({ length: pages }).map((_, idx) => (
          <PageItem key={idx} page={idx + 1} />
        ))}

        <PaginationItem>
          <PaginationNext href="#" />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  );
};
