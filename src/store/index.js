import { configureStore } from '@reduxjs/toolkit';
import itemsReducer from './slices/itemsSlice';
import ordersReducer from './slices/ordersSlice';

export const store = configureStore({
  reducer: {
    items: itemsReducer,
    orders: ordersReducer,
  },
});