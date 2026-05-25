import { useEffect } from "react";

import { useSelector, useDispatch } from "react-redux";

import Cart from "./components/Cart/Cart";
import Header from "./components/Layout/Header";
import Products from "./components/Shop/Products";
import Notification from "./components/UI/Notification";

import { sendCartData } from "./store/cart-slice";

let isInitial = true;

function App() {
  const cart = useSelector((state) => state.cart);

  const notification = useSelector(
    (state) => state.cart.notification
  );

  const dispatch = useDispatch();

  useEffect(() => {
    if (isInitial) {
      isInitial = false;
      return;
    }

    dispatch(sendCartData(cart));
  }, [cart.items, dispatch]);

  return (
    <>
      {notification && (
        <Notification
          status={notification.status}
          title={notification.title}
          message={notification.message}
        />
      )}

      <Header />

      <Cart />

      <Products />
    </>
  );
}

export default App;