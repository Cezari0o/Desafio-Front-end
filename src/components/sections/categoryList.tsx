import { randomInt } from "crypto";
import { Checkbox } from "@/components/ui";

export interface CategoryListProps {
  expanded?: boolean;
}

export const CategoryList = ({ expanded = false}: CategoryListProps) => {
  const categoryList = Array.from({ length: 1e2 }).map((_, idx) => ({ title: `cat ${idx + 1}`, count: randomInt(1, 25) }));
  
  const list = expanded ? categoryList : categoryList.slice(0,8)
  return list.map(category => (
    <Checkbox />
  ));
};
