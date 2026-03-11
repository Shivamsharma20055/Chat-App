import {createSlice} from '@reduxjs/toolkit';

const initialState={
    user:null,
    loading:false,
    onlineUsers:[],
    allUsers:[],
    error:null,

}

const authSlice=createSlice({
    name:'auth',
    initialState,
    reducers:{
        loginSuccess:(state,action)=>{
            state.loading=false;
            state.user=action.payload.user

        },
        loginFailure:(state,action)=>{
            state.loading=false;
            state.error=action.payload;

        },
        logout:(state,action)=>{
            state.loading=false;
            state.user=null;
            state.error=null;
        }
    }
  

})
  export const {loginSuccess,loginFailure,logout} =authSlice.actions;
  export default authSlice.reducer;