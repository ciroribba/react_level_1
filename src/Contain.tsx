import ProductItem from "./components/ProductItem"

export const Contain = () => {
const products = [
  {
    id: 1,
    name: "Product 1",
    price: 100,
  },
  {
    id: 2,
    name: "Product 2",
    price: 200,
  },
  
  {
    id: 3,
    name: "Product 3",
    price: 300,
  },
]

  return (
    <>
      <h2>Listado de productos (Concepto Map)</h2>
      {products.map((product) => (
        <ProductItem key={product.id} product={product} />
      ))}
    </>
  );
}

export default Contain