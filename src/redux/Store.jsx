import { configureStore } from "@reduxjs/toolkit";
import global from './FlowerSlice'

const myStore = configureStore({
    reducer: {
        flower: global
    }
})

export default myStore