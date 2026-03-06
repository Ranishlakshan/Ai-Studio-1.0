import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

// Dummy data for orders
const dummyOrders = [
  {
    id: 1,
    name: 'Casual T-Shirt',
    image: 'https://picsum.photos/300/200?random=1',
    price: 25.99,
    description: 'Comfortable cotton t-shirt for everyday wear.',
    status: 'Delivered',
  },
  {
    id: 2,
    name: 'Denim Jeans',
    image: 'https://picsum.photos/300/200?random=2',
    price: 59.99,
    description: 'Classic blue denim jeans with a slim fit.',
    status: 'Shipped',
  },
  {
    id: 3,
    name: 'Leather Jacket',
    image: 'https://picsum.photos/300/200?random=3',
    price: 129.99,
    description: 'Stylish leather jacket for a bold look.',
    status: 'Processing',
  },
  {
    id: 4,
    name: 'Summer Dress',
    image: 'https://picsum.photos/300/200?random=4',
    price: 49.99,
    description: 'Light and airy summer dress perfect for warm days.',
    status: 'Delivered',
  },
  {
    id: 5,
    name: 'Sneakers',
    image: 'https://picsum.photos/300/200?random=5',
    price: 79.99,
    description: 'Comfortable sneakers for sports and casual outings.',
    status: 'Shipped',
  },
  {
    id: 6,
    name: 'Wool Sweater',
    image: 'https://picsum.photos/300/200?random=6',
    price: 69.99,
    description: 'Warm wool sweater for chilly evenings.',
    status: 'Processing',
  },
];

// Async thunk for fetching orders (now returns dummy data)
export const fetchOrders = createAsyncThunk('orders/fetchOrders', async () => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 1000));
  return dummyOrders;
});

const ordersSlice = createSlice({
  name: 'orders',
  initialState: {
    orders: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchOrders.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchOrders.fulfilled, (state, action) => {
        state.loading = false;
        state.orders = action.payload;
      })
      .addCase(fetchOrders.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export default ordersSlice.reducer;