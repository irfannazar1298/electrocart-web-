import { createSlice } from "@reduxjs/toolkit"

const wishlistSlice = createSlice({
    name: "wishlist",
    initialState: [],
    reducers: {
        addToWishlist: (state, action) => {
            if (!state.some(product => product.id === action.payload.id)) {
                state.push(action.payload)
            }
        },
        removeFromWishlist: (state, action) =>
            state.filter(product => product.id !== action.payload),
        clearWishlist: () => []
    }
})

export const { addToWishlist, removeFromWishlist, clearWishlist } = wishlistSlice.actions
export default wishlistSlice.reducer
