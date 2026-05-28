import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  newTicketAlert: null,
  pendingTicketsCount: 0,
}

const notificationSlice = createSlice({
  name: 'notifications',
  initialState,
  reducers: {
    setNewTicketAlert: (state, action) => {
      state.newTicketAlert = action.payload
    },
    clearNewTicketAlert: (state) => {
      state.newTicketAlert = null
    },
    setPendingTicketsCount: (state, action) => {
      state.pendingTicketsCount = action.payload
    },
  },
})

export const { setNewTicketAlert, clearNewTicketAlert, setPendingTicketsCount } = notificationSlice.actions
export default notificationSlice.reducer