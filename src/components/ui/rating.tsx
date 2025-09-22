import { Star } from "lucide-react";

export interface RatingProps {
  total: number;
}

export const Rating = ({ total }: RatingProps) => {
  return (
    <div
      role="presentation"
      className="rounded-md bg-amber-100 border-2 border-gray-50 text-amber-800 flex gap-1 p-2 items-center w-fit"
      tabIndex={-1}
    >
      <Star />
      <span className="font-semibold">{total.toFixed(1)}</span>
    </div>
  );
};
