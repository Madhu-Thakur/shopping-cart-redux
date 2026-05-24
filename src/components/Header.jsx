import { useDispatch } from "react-redux";

import { cartActions } from "../store/cart-slice";

function Header() {
  const dispatch = useDispatch();

  function toggleHandler() {
    dispatch(cartActions.toggleCart());
  }

  return (
    <header className="header">
      <h1>Shopping Cart</h1>

      <button onClick={toggleHandler}>
        My Cart
      </button>
    </header>
  );
}

export default Header;