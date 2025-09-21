"use client";

import { User } from "@/types";
import { Avatar } from "@/components/ui";
import { ChevronDown } from "lucide-react";

export interface HeaderLoggerUserProps {
  user: User;
}

export const HeaderLoggerUser = ({ user }: HeaderLoggerUserProps) => {
  return (
    <div className="flex items-center gap-3" onClick={() => {}}>
      <Avatar
        imgProps={{
          imgAlt: "Imagem do Usuário logado",
          src: user.avatarImg,
        }}
      />
      <span>{`${user.firstName} ${user.lastName}`}</span>

      <ChevronDown fontSize={16} />
    </div>
  );
};
