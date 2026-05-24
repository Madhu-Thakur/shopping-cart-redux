import { useDispatch } from "react-redux";

import { cartActions } from "../../store/cart-slice";

function CartItem(props) {
  const dispatch = useDispatch();

  const { title, quantity, totalPrice, id } =
    props.item;

  function removeItemHandler() {
    dispatch(cartActions.removeFromCart(id));
  }

  function addItemHandler() {
    dispatch(
      cartActions.addToCart({
        id,
        title,
        price: totalPrice / quantity,
      })
    );
  }

  return (
    <div className="cart-item">
      <div>
        <h2>{title}</h2>

        <p>Quantity: {quantity}</p>

        <h3>Total: ₹{totalPrice}</h3>
      </div>

      <div>
        <button onClick={removeItemHandler}>
          -
        </button>

        <button onClick={addItemHandler}>
          +
        </button>
      </div>
    </div>
  );
}

export default CartItem;