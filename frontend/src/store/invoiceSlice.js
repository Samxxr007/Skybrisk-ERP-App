import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import invoiceService from '../services/invoiceService';

const initialState = {
    invoices: [],
    isLoading: false,
    isError: false,
    isSuccess: false,
    message: '',
};

export const getInvoices = createAsyncThunk('invoice/getAll', async (_, thunkAPI) => {
    try {
        const token = thunkAPI.getState().auth.user.token;
        return await invoiceService.getInvoices(token);
    } catch (error) {
        return thunkAPI.rejectWithValue(error.response.data.message);
    }
});

export const createInvoice = createAsyncThunk('invoice/create', async (invoiceData, thunkAPI) => {
    try {
        const token = thunkAPI.getState().auth.user.token;
        return await invoiceService.createInvoice(invoiceData, token);
    } catch (error) {
        return thunkAPI.rejectWithValue(error.response.data.message);
    }
});

export const invoiceSlice = createSlice({
    name: 'invoice',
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
            .addCase(getInvoices.pending, (state) => {
                state.isLoading = true;
            })
            .addCase(getInvoices.fulfilled, (state, action) => {
                state.isLoading = false;
                state.isSuccess = true;
                state.invoices = action.payload.data;
            })
            .addCase(createInvoice.pending, (state) => {
                state.isLoading = true;
            })
            .addCase(createInvoice.fulfilled, (state, action) => {
                state.isLoading = false;
                state.isSuccess = true;
                state.invoices.unshift(action.payload.data);
            });
    },
});

export const { reset } = invoiceSlice.actions;
export default invoiceSlice.reducer;
