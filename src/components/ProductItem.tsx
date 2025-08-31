type ProductItemProps = {
  product: {
    id: number;
    name: string;
    price: number;
  };
};

const ProductItem = ({ product }: ProductItemProps) => {
  const { name, price } = product;
  return (
    <div>
      <h2>{name}</h2>
      <p>{price}</p>
    </div>
  );
};

export default ProductItem;
