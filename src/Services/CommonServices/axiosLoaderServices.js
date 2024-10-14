import axios from 'axios';
import { store } from '../../App';

// import { failureResponse } from './AjaxService';
import { failureResponse } from './ajaxService';

const axiosLoaderServices = axios.create();

axiosLoaderServices.interceptors.response.use(async (config) => {

    store.dispatch({ type: "HIDE_SPINNER" })
    return config;
}, function (error) {

    failureResponse(error)
    return Promise.reject(error);
});

axiosLoaderServices.interceptors.request.use(async (config) => {
    const token = "Bearer" + ' ' + localStorage.getItem("token");
    config.headers.Authorization = token;
    store.dispatch({ type: "SHOW_SPINNER" })
    return config;
}, function (error) {
    failureResponse(error)
    return Promise.reject(error);
});

export default axiosLoaderServices;
