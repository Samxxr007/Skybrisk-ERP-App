import { configureStore } from '@reduxjs/toolkit';
import authReducer from './authSlice';
import productReducer from './productSlice';
import partnerReducer from './partnerSlice';
import orderReducer from './orderSlice';
import grnReducer from './grnSlice';
import invoiceReducer from './invoiceSlice';

export const store = configureStore({
    reducer: {
        auth: authReducer,
        product: productReducer,
        partner: partnerReducer,
        order: orderReducer,
        grn: grnReducer,
        invoice: invoiceReducer,
    },
});
