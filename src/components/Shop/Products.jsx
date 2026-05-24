import ProductItem from "./ProductItem";

const DUMMY_PRODUCTS = [
  {
    id: "p1",
    price: 100,
    title: "Book",
    description: "Redux Book",
  },

  {
    id: "p2",
    price: 200,
    title: "Laptop",
    description: "Gaming Laptop",
  },

  {
    id: "p3",
    price: 300,
    title: "Phone",
    description: "Smart Phone",
  },
];

function Products() {
  return (
    <section className="products">
      {DUMMY_PRODUCTS.map((product) => (
        <ProductItem
          key={product.id}
          item={product}
        />
      ))}
    </section>
  );
}

export default Products;