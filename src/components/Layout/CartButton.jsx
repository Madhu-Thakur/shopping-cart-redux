import { useSelector } from "react-redux";

function CartButton() {
  const totalQuantity = useSelector(
    (state) => state.cart.totalQuantity
  );

  return (
    <button className="cart-button">
      My Cart ({totalQuantity})
    </button>
  );
}

export default CartButton;