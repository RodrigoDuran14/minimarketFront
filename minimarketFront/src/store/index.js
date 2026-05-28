import { configureStore } from '@reduxjs/toolkit'
import authReducer from './slices/authSlice'
import branchReducer from './slices/branchSlice'
import cartReducer from './slices/cartSlice'
import notificationReducer from './slices/notificationSlice'
import uiReducer from './slices/uiSlice'

export const store = configureStore({
  reducer: {
    auth: authReducer,
    branch: branchReducer,
    cart: cartReducer,
    notifications: notificationReducer,
    ui: uiReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false,
    }),
})