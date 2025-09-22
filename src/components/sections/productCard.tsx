"use client";

import { Product } from "@/types";
import Image from "next/image";
import { Button, Rating } from "@/components/ui";
import { Eye, Plus } from "lucide-react";
import Link from "next/link";

export interface ProductCardProps {
  product: Product;
}

export const ProductCard = ({ product }: ProductCardProps) => {
  const priceFormatter = new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
  return (
    <div className="rounded-md border-1 border-gray-300">
      <div className="w-full h-70 flex items-center justify-center p-5 relative rounded-md rounded-b-none overflow-hidden">
        <Image
          className="bg-[#8859b6]/40 border-b-1 border-inherit size-full object-cover"
          alt={product.title}
          src={product.thumbnail}
          fill
        />
      </div>

      <div className="p-3 flex flex-col">
        <div className="flex justify-between gap-5 items-center">
          <h6 className="whitespace-nowrap overflow-hidden text-ellipsis">
            {product.title}
          </h6>
          <span className="text-xl font-semibold">
            {priceFormatter.format(product.price)}
          </span>
        </div>

        <span className="text-gray-500">{product.brand}</span>
        <div className="my-3">
          <Rating total={product.rating} />
        </div>

        <div className="w-full flex gap-2 items-stretch">
          <Button variant="default" className="flex-1 cursor-pointer">
            <Plus /> Carrinho
          </Button>
          <Button
            asChild
            variant="outline"
            className="flex-1 cursor-pointer border-main"
          >
            <Link href={`/produto/${product.id}`}>
              <Eye /> Ver mais
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
};
