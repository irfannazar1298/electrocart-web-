import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";


export const getAllProducts = createAsyncThunk(
    "product/getAllProducts",
    async (_, { rejectWithValue }) => {
        const categories = ["smartphones", "laptops", "tablets", "mobile-accessories"]

        try {
            const responses = await Promise.all(
                categories.map(category =>
                    axios.get(`https://dummyjson.com/products/category/${category}`)
                )
            )
            return responses.flatMap(response => response.data.products)
        } catch (error) {
            return rejectWithValue(
                error.response?.data?.message || error.message || "Unable to load products."
            )
        }
    },
    {
        condition: (_, { getState }) =>
            getState().productReducer.status !== "loading"
    }
)

const productSlice = createSlice({
    name:"products",
    initialState:{
        loading:true,
        status:"idle",
        allProducts:[],
        dummyAllProducts:[],
        error:"",
        searchQuery:""
    },
    reducers:{
        //define only synchronous actions
        searchProduct:(state,action)=>{
            const query = String(action.payload || "").trim().toLowerCase()
            state.searchQuery = String(action.payload || "")
            state.allProducts = state.dummyAllProducts.filter(item =>
                item.title.toLowerCase().includes(query)
            )
        }

    },
    extraReducers:(builder)=>{
        builder.addCase(getAllProducts.fulfilled,(state,action)=>{
            state.loading = false
            state.status = "succeeded"
            state.dummyAllProducts = action.payload
            const query = state.searchQuery.trim().toLowerCase()
            state.allProducts = action.payload.filter(item =>
                item.title.toLowerCase().includes(query)
            )
            state.error = ""
        })
        builder.addCase(getAllProducts.pending,(state)=>{
            state.loading = true
            state.status = "loading"
            state.error = ""
        })
        builder.addCase(getAllProducts.rejected,(state,action)=>{
            state.loading = false
            state.status = "failed"
            state.error = action.payload || action.error.message || "Unable to load products."
        })
        
        
    }


})

export const {searchProduct} = productSlice.actions
export default productSlice.reducer