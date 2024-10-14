import { combineReducers } from "redux";
import SpinnerReducer from "./SpinnerReducer";
import { LoginDetailsReducer } from "./LoginDetailsReducer";

const rootReducer = combineReducers({
    spinner: SpinnerReducer,
    loginDetails : LoginDetailsReducer


});

export default rootReducer