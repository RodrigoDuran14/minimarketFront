import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  items: [],
  total: 0,
  subtotal: 0,
  discount: 0,
  tax: 0,
  customer: null,
  paymentMethod: null,
}

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addItem: (state, action) => {
      const existing = state.items.find(i => i.productId === action.payload.productId)
      if (existing) {
        existing.quantity += action.payload.quantity
      } else {
        state.items.push(action.payload)
      }
      // Recalcular totales (se puede hacer con un helper externo)
    },
    removeItem: (state, action) => {
      state.items = state.items.filter(i => i.productId !== action.payload)
    },
    updateQuantity: (state, action) => {
      const { productId, quantity } = action.payload
      const item = state.items.find(i => i.productId === productId)
      if (item) item.quantity = quantity
    },
    clearCart: (state) => {
      state.items = []
      state.total = 0
      state.subtotal = 0
      state.discount = 0
      state.tax = 0
      state.customer = null
      state.paymentMethod = null
    },
    setCustomer: (state, action) => {
      state.customer = action.payload
    },
    setPaymentMethod: (state, action) => {
      state.paymentMethod = action.payload
    },
  },
})

export const { addItem, removeItem, updateQuantity, clearCart, setCustomer, setPaymentMethod } = cartSlice.actions
export default cartSlice.reducer