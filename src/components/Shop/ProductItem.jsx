import { useDispatch } from "react-redux";

import { cartActions } from "../../store/cart-slice";

function ProductItem(props) {
  const dispatch = useDispatch();

  const { title, price, description, id } =
    props.item;

  function addToCartHandler() {
    dispatch(
      cartActions.addToCart({
        id,
        title,
        price,
      })
    );
  }

  return (
    <div className="product-item">
      <h2>{title}</h2>

      <p>{description}</p>

      <h3>₹{price}</h3>

      <button onClick={addToCartHandler}>
        Add To Cart
      </button>
    </div>
  );
}

export default ProductItem;