import { useSelector } from "react-redux";

import Header from "./components/Header";
import Cart from "./components/Cart";

function App() {
  const isCartVisible = useSelector(
    (state) => state.cart.isCartVisible
  );

  return (
    <>
      <Header />

      {isCartVisible && <Cart />}
    </>
  );
}

export default App;