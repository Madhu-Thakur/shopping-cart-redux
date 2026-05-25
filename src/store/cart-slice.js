import {
  createSlice,
  createAsyncThunk,
} from "@reduxjs/toolkit";

export const sendCartData = createAsyncThunk(
  "cart/sendCartData",

  async (cart, thunkAPI) => {
    const FIREBASE_URL =
      import.meta.env.VITE_FIREBASE_URL;

    try {
      const response = await fetch(
        `${FIREBASE_URL}/cart.json`,
        {
          method: "PUT",
          body: JSON.stringify(cart),
        }
      );

      if (!response.ok) {
        throw new Error("Sending failed");
      }

      return "Cart data sent successfully";
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.message
      );
    }
  }
);

const cartSlice = createSlice({
  name: "cart",

  initialState: {
    items: [],
    totalQuantity: 0,
    notification: null,
  },

  reducers: {
    addToCart(state, action) {
      const newItem = action.payload;

      const existingItem = state.items.find(
        (item) => item.id === newItem.id
      );

      state.totalQuantity++;

      if (!existingItem) {
        state.items.push({
          id: newItem.id,
          price: newItem.price,
          title: newItem.title,
          quantity: 1,
          totalPrice: newItem.price,
        });
      } else {
        existingItem.quantity++;
        existingItem.totalPrice +=
          newItem.price;
      }
    },

    removeFromCart(state, action) {
      const id = action.payload;

      const existingItem = state.items.find(
        (item) => item.id === id
      );

      state.totalQuantity--;

      if (existingItem.quantity === 1) {
        state.items = state.items.filter(
          (item) => item.id !== id
        );
      } else {
        existingItem.quantity--;
        existingItem.totalPrice -=
          existingItem.price;
      }
    },
  },

  extraReducers: (builder) => {
    builder
      .addCase(sendCartData.pending, (state) => {
        state.notification = {
          status: "pending",
          title: "Sending...",
          message: "Sending cart data!",
        };
      })

      .addCase(
        sendCartData.fulfilled,
        (state) => {
          state.notification = {
            status: "success",
            title: "Success!",
            message:
              "Successfully sent cart data!",
          };
        }
      )

      .addCase(
        sendCartData.rejected,
        (state, action) => {
          state.notification = {
            status: "error",
            title: "Error!",
            message: action.payload,
          };
        }
      );
  },
});

export const cartActions =
  cartSlice.actions;

export default cartSlice.reducer;