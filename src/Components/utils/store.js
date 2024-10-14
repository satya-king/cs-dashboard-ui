import { applyMiddleware, combineReducers, legacy_createStore } from "redux";
import { composeWithDevTools } from 'redux-devtools-extension';
import thunk from "redux-thunk";
import rootReducer from "./Reducers/rootReducers";

export const reduxStore = legacy_createStore(rootReducer, composeWithDevTools(applyMiddleware(thunk)));