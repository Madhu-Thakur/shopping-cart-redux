import { useSelector } from "react-redux";

import CartItem from "./CartItem";

function Cart() {
  const items = useSelector(
    (state) => state.cart.items
  );

  return (
    <section className="cart">
      <h2>Your Cart</h2>

      {items.map((item) => (
        <CartItem
          key={item.id}
          item={item}
        />
      ))}
    </section>
  );
}

export default Cart;