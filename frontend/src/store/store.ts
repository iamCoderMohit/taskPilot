import { combineReducers, configureStore } from "@reduxjs/toolkit";
import weekSliceReducer from '../features/weekSlice'
import monthSliceReducer from '../features/monthSlice'
import editSliceReducer from '../features/editSlice'
import userSliceReducer from '../features/userSlice'
import searchSliceReducer from '../features/searchSlice'
//@ts-ignore
import storage from 'redux-persist/lib/storage'
import { persistReducer, persistStore } from "redux-persist";

const persistConfig = {
    key: 'root',
    storage
}

const rootReducer = combineReducers({
    weekTasks: weekSliceReducer,
    monthTasks: monthSliceReducer,
    editTasks: editSliceReducer,
    userInfo: userSliceReducer,
    searchTask: searchSliceReducer
})

const persistedReducer = persistReducer(persistConfig, rootReducer)

export const store = configureStore({
    reducer: persistedReducer
})

export const persistor = persistStore(store)