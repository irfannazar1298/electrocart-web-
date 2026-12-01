import { configureStore } from "@reduxjs/toolkit";
import productSlice from "./slices/productSlice"
import wishlistSlice from "./slices/wishlistSlice"
import cartSlice from "./slices/cartSlice"

const loadSavedItems = key => {
    try {
        const savedItems = window.localStorage.getItem(key)
        const parsedItems = savedItems ? JSON.parse(savedItems) : []

        if (!Array.isArray(parsedItems)) {
            throw new TypeError(`Saved ${key} data must be an array.`)
        }

        return parsedItems
    } catch (error) {
        console.error(`Unable to restore ${key} from local storage.`, error)
        return []
    }
}

const cartStore = configureStore({
    reducer:{
        productReducer:productSlice,
        wishlistReducer:wishlistSlice,
        cartReducer:cartSlice
    },
    preloadedState: {
        cartReducer: loadSavedItems("electrocart-cart"),
        wishlistReducer: loadSavedItems("electrocart-wishlist")
    }

})

cartStore.subscribe(() => {
    const state = cartStore.getState()

    for (const [key, items] of [
        ["electrocart-cart", state.cartReducer],
        ["electrocart-wishlist", state.wishlistReducer]
    ]) {
        try {
            window.localStorage.setItem(key, JSON.stringify(items))
        } catch (error) {
            console.error(`Unable to save ${key} to local storage.`, error)
        }
    }
})

export default cartStore