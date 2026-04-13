import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    loading: false,
    user: [],
    error:null
}

const userSlice = createSlice({
    name: "user",
    initialState,
    reducers: {
        fetchUsersload: (state) => {
            state.loading = true,
                state.error = null
        },
        fetchUsersSuccess: (state, action) => {
            state.loading = false;
            state.user = action.payload,
                state.error = null
        },
        fetchUsersFailure: (state, action) => {
            state.loading = false;
            state.user = action.payload,
                state.error = action.payload
        }
    }
});

export const {
  fetchUsersload,
  fetchUsersSuccess,
  fetchUsersFailure
} = userSlice.actions;

export default userSlice.reducer;