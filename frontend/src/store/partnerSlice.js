import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import partnerService from '../services/partnerService';

const initialState = {
    partners: [],
    isError: false,
    isSuccess: false,
    isLoading: false,
    message: '',
};

// Create new partner
export const createPartner = createAsyncThunk(
    'partners/create',
    async (partnerData, thunkAPI) => {
        try {
            const token = thunkAPI.getState().auth.user?.token;
            return await partnerService.createPartner(partnerData, token);
        } catch (error) {
            const message =
                (error.response && error.response.data && error.response.data.message) ||
                error.message ||
                error.toString();
            return thunkAPI.rejectWithValue(message);
        }
    }
);

// Update partner
export const updatePartner = createAsyncThunk(
    'partners/update',
    async ({ id, partnerData }, thunkAPI) => {
        try {
            const token = thunkAPI.getState().auth.user?.token;
            return await partnerService.updatePartner(id, partnerData, token);
        } catch (error) {
            const message =
                (error.response && error.response.data && error.response.data.message) ||
                error.message ||
                error.toString();
            return thunkAPI.rejectWithValue(message);
        }
    }
);

// Get partners
export const getPartners = createAsyncThunk(
    'partners/getAll',
    async (type, thunkAPI) => {
        try {
            const token = thunkAPI.getState().auth.user?.token;
            return await partnerService.getPartners(type, token);
        } catch (error) {
            const message =
                (error.response && error.response.data && error.response.data.message) ||
                error.message ||
                error.toString();
            return thunkAPI.rejectWithValue(message);
        }
    }
);

// Delete partner
export const deletePartner = createAsyncThunk(
    'partners/delete',
    async (id, thunkAPI) => {
        try {
            const token = thunkAPI.getState().auth.user?.token;
            return await partnerService.deletePartner(id, token);
        } catch (error) {
            const message =
                (error.response && error.response.data && error.response.data.message) ||
                error.message ||
                error.toString();
            return thunkAPI.rejectWithValue(message);
        }
    }
);

export const partnerSlice = createSlice({
    name: 'partner',
    initialState,
    reducers: {
        reset: (state) => initialState,
    },
    extraReducers: (builder) => {
        builder
            .addCase(createPartner.pending, (state) => {
                state.isLoading = true;
            })
            .addCase(createPartner.fulfilled, (state, action) => {
                state.isLoading = false;
                state.isSuccess = true;
                state.partners.push(action.payload.data);
            })
            .addCase(createPartner.rejected, (state, action) => {
                state.isLoading = false;
                state.isError = true;
                state.message = action.payload;
            })
            .addCase(updatePartner.pending, (state) => {
                state.isLoading = true;
            })
            .addCase(updatePartner.fulfilled, (state, action) => {
                state.isLoading = false;
                state.isSuccess = true;
                state.partners = state.partners.map((partner) =>
                    partner._id === action.payload.data._id ? action.payload.data : partner
                );
            })
            .addCase(updatePartner.rejected, (state, action) => {
                state.isLoading = false;
                state.isError = true;
                state.message = action.payload;
            })
            .addCase(getPartners.pending, (state) => {
                state.isLoading = true;
            })
            .addCase(getPartners.fulfilled, (state, action) => {
                state.isLoading = false;
                state.isSuccess = true;
                state.partners = action.payload.data;
            })
            .addCase(getPartners.rejected, (state, action) => {
                state.isLoading = false;
                state.isError = true;
                state.message = action.payload;
            })
            .addCase(deletePartner.pending, (state) => {
                state.isLoading = true;
            })
            .addCase(deletePartner.fulfilled, (state, action) => {
                state.isLoading = false;
                state.isSuccess = true;
                state.partners = state.partners.filter(
                    (partner) => partner._id !== action.meta.arg
                );
            })
            .addCase(deletePartner.rejected, (state, action) => {
                state.isLoading = false;
                state.isError = true;
                state.message = action.payload;
            });
    },
});

export const { reset } = partnerSlice.actions;
export default partnerSlice.reducer;
