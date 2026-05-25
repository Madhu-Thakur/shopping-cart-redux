import { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";

import Cart from "./components/Cart/Cart";
import Header from "./components/Layout/Header";
import Products from "./components/Shop/Products";
import Notification from "./components/UI/Notification";

import { uiActions } from "./store/ui-slice";
import { cartActions } from "./store/cart-slice";

let isInitial = true;

function App() {
  const cart = useSelector((state) => state.cart);

  const notification = useSelector(
    (state) => state.ui.notification
  );

  const dispatch = useDispatch();

  const FIREBASE_URL =
    import.meta.env.VITE_FIREBASE_URL;

  // GET REQUEST
  useEffect(() => {
    const fetchCartData = async () => {
      const response = await fetch(
        `${FIREBASE_URL}/cart.json`
      );

      if (!response.ok) {
        throw new Error(
          "Could not fetch cart data!"
        );
      }

      const data = await response.json();

      dispatch(
        cartActions.replaceCart({
          items: data.items || [],
          totalQuantity:
            data.totalQuantity,
        })
      );
    };

    fetchCartData().catch((error) => {
      dispatch(
        uiActions.showNotification({
          status: "error",
          title: "Error!",
          message:
            "Fetching cart data failed!",
        })
      );
    });
  }, [dispatch, FIREBASE_URL]);

  // PUT REQUEST
  useEffect(() => {
    if (isInitial) {
      isInitial = false;
      return;
    }

    const sendCartData = async () => {
      dispatch(
        uiActions.showNotification({
          status: "pending",
          title: "Sending...",
          message: "Sending cart data!",
        })
      );

      const response = await fetch(
        `${FIREBASE_URL}/cart.json`,
        {
          method: "PUT",

          body: JSON.stringify(cart),
        }
      );

      if (!response.ok) {
        throw new Error("Sending failed.");
      }

      dispatch(
        uiActions.showNotification({
          status: "success",
          title: "Success!",
          message:
            "Successfully sent cart data!",
        })
      );
    };

    sendCartData().catch((error) => {
      dispatch(
        uiActions.showNotification({
          status: "error",
          title: "Error!",
          message:
            "Sending cart data failed!",
        })
      );
    });
  }, [cart, dispatch, FIREBASE_URL]);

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