import { PropsWithChildren } from "react";

export const ProdutoLayout = ({ children }: PropsWithChildren) => {
  return <div className="p-7">{children}</div>;
};

export default ProdutoLayout;
