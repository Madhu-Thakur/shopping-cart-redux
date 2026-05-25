import { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";

import Cart from "./components/Cart/Cart";
import Header from "./components/Layout/Header";
import Products from "./components/Shop/Products";
import Notification from "./components/UI/Notification";

import { uiActions } from "./store/ui-slice";

let isInitial = true;

function App() {
  const cart = useSelector((state) => state.cart);

  const notification = useSelector(
    (state) => state.ui.notification
  );

  const dispatch = useDispatch();

  const FIREBASE_URL =
    import.meta.env.VITE_FIREBASE_URL;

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
          message: "Sending cart data failed!",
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