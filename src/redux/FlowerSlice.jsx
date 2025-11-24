import { createSlice } from '@reduxjs/toolkit'


const flowerSlice = createSlice({
    name: 'flower',
    initialState: {
        cartItem: []
    },
    reducers: {
        addCart: ( el,action ) => {
            const findProduct = el.cartItem.find( ( el )  => el.id == action.payload)
            if( !findProduct ){
                el.cartItem.push( action.payload )
            }
        }
    }
})

export const { addCart } = flowerSlice.actions
export default flowerSlice.reducer