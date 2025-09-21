"use client";

import { Avatar } from "@/components/ui";
import { ShoppingCart } from "lucide-react";

export const HeaderCart = () => {
  return <Avatar icon={<ShoppingCart />} hasNotification onClick={() => {}} />;
};
