import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import grnService from '../services/grnService';

const initialState = {
    grns: [],
    isLoading: false,
    isError: false,
    isSuccess: false,
    message: '',
};

export const getGRNs = createAsyncThunk('grn/getAll', async (_, thunkAPI) => {
    try {
        const token = thunkAPI.getState().auth.user.token;
        return await grnService.getGRNs(token);
    } catch (error) {
        return thunkAPI.rejectWithValue(error.response.data.message);
    }
});

export const createGRN = createAsyncThunk('grn/create', async (grnData, thunkAPI) => {
    try {
        const token = thunkAPI.getState().auth.user.token;
        return await grnService.createGRN(grnData, token);
    } catch (error) {
        return thunkAPI.rejectWithValue(error.response.data.message);
    }
});

export const grnSlice = createSlice({
    name: 'grn',
    initialState,
    reducers: {
        reset: (state) => {
            state.isLoading = false;
            state.isError = false;
            state.isSuccess = false;
            state.message = '';
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(getGRNs.pending, (state) => {
                state.isLoading = true;
            })
            .addCase(getGRNs.fulfilled, (state, action) => {
                state.isLoading = false;
                state.isSuccess = true;
                state.grns = action.payload.data;
            })
            .addCase(createGRN.pending, (state) => {
                state.isLoading = true;
            })
            .addCase(createGRN.fulfilled, (state, action) => {
                state.isLoading = false;
                state.isSuccess = true;
                state.grns.unshift(action.payload.data);
            });
    },
});

export const { reset } = grnSlice.actions;
export default grnSlice.reducer;
