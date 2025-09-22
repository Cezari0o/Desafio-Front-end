export const ProdutoPage = async (props: PageProps<"/produto/[id]">) => {
  return <div>Produto {(await props.params).id}</div>;
};

export default ProdutoPage;
