import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  sidebarOpen: true,
  isLoadingGlobal: false,
  modalOpen: false,
  modalContent: null,
}

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    toggleSidebar: (state) => {
      state.sidebarOpen = !state.sidebarOpen
    },
    setGlobalLoading: (state, action) => {
      state.isLoadingGlobal = action.payload
    },
    openModal: (state, action) => {
      state.modalOpen = true
      state.modalContent = action.payload
    },
    closeModal: (state) => {
      state.modalOpen = false
      state.modalContent = null
    },
  },
})

export const { toggleSidebar, setGlobalLoading, openModal, closeModal } = uiSlice.actions
export default uiSlice.reducer