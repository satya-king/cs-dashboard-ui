import axios from "axios";
import Sweetalert, { ClearLocalStorage } from "./commonFunctions";
import { LOGIN_DOMAIN,LOGIN_PAGE_URL } from "../../Components/utils/URL/UIURLS";
import axiosLoaderServices from "./axiosLoaderServices";
import { REFRESH_TOKEN_URL } from "./ConfigService";
import { store } from "../../App";
import { SET_SESSION_POSITION_TIME,LOGOUT } from "../../Components/utils/URL/actions";
import masterService from "./masterService";
import moment from "moment";

var createGuest = require("cross-domain-storage/guest");

export const CommonAjaxGetRequestWithParams = async (url, params) => {
    let res = ''
    //  var token=JSON.parse(localStorage.getItem("token"));
    try {
        res = await axiosLoaderServices({
            url: url,
            method: 'get',
            params: params,
            // headers:{ Authorization: "Bearer " + token}
        })
        if (res.status === 200) {
            console.log(res.status)
        }
        return res.data
    }
    catch (err) {
        //failureResponse(err);
    }
};


// export const CommonAjaxGetRequestWithURLParams= async (url) => {   
//     let res=''
//    //  var token=JSON.parse(localStorage.getItem("token"));
//     try {
//         res = await axiosLoaderServices({
//             url: url,
//             method: 'get',
//            // headers:{ Authorization: "Bearer " + token}
//         })
//         if(res.status === 200){
//             console.log(res.status)
//         }    
//         return res.data
//     }
//     catch (err) {
//         //failureResponse(err);
//     }
// };

export const CommonAjaxPostRequest = async (url, values) => {
    let res = '';
    try {
        res = await axios({
            url: url,
            method: 'post',
            data: values,
        })
        if (res.status === 200) {

            console.log(res.status)
        }
        return res.data
    }
    catch (err) {
    }
};
export async function refreshToken() {
    let tokenRes = await CommonAjaxRefreshToken(REFRESH_TOKEN_URL)
    if (tokenRes !== '' && tokenRes !== undefined && tokenRes !== null) {
        if (tokenRes.errorMessage === 'Invalid Token ') {
            Sweetalert("Your Session has Expired!.", "error").then(function () {
                ClearLocalStorage()
                store.dispatch({ type: LOGOUT })
                // window.location.href = LOGIN_PAGE_URL
            })
        }
        else {
            console.log("tokenRes", tokenRes)
            var mainAppguest = createGuest(LOGIN_DOMAIN);
            mainAppguest.set('token', JSON.stringify(tokenRes.access_token), function (_error, _data) {
            });
            mainAppguest.set('refresh_token', JSON.stringify(tokenRes.refresh_token), function (_error, _data) {
            });
            localStorage.setItem('token', (tokenRes.access_token))
            localStorage.setItem('refresh_token', (tokenRes.refresh_token))
            let sessionRes = await masterService.getSessionExpireTime();
            if (sessionRes.status === 200) {
                let exp = sessionRes?.headers["exp"];
                var date = new Date((exp * 1000));
                var expDate = moment(date).tz('GMT').subtract(2, 'minutes').toDate();
                store.dispatch({ type: SET_SESSION_POSITION_TIME, payload: { sessionDate: expDate } })
            }
            store.dispatch({ type: "HIDE_LOADER", payload: false })
        }
    } else {
        // if (err.response.status === 401) {
        Sweetalert("Your Session has Expired!.", "error").then(function () {
            store.dispatch({ type: "HIDE_SPINNER" })
            ClearLocalStorage()
            store.dispatch({ type: LOGOUT })
            // window.location.href = LOGIN_PAGE_URL
        })
    }
}

export const CommonAjaxRefreshToken = async (url) => {
    // alert('hi')
    // let refresh_token = await fetchDataFromCrossDomainGuest('refresh_token')
    let refresh_token = localStorage.getItem("refresh_token")
    // alert(refresh_token)
    let res = ''
    var urlencoded = new URLSearchParams();
    urlencoded.append('refresh_token', refresh_token);
    var Headers = {
        'Content-Type': 'application/x-www-form-urlencoded',
        "Access-Control-Allow-Origin": "*",
        "Access-Control-Allow-Methods": "POST"
    }

    try {
        res = await axios.post(url, urlencoded, Headers);
        console.log(res)

        if (res.status === 200) {
            console.log(res.status)
        }
        return res.data
    }
    catch (res) {
        if (res?.request?.status === 401) {
            store.dispatch({ type: "HIDE_SPINNER" })
            Sweetalert("Your Session has Expired!.", "error").then(function () {
                ClearLocalStorage()
                store.dispatch({ type: LOGOUT })
                // window.location.href = LOGIN_PAGE_URL
            })
        }
    }

};


export function failureResponse(res) {
    console.log(res.request.status)
    let errorMessage = "Something Went Wrong. Please Try again 65767";
    if (res.request !== undefined) {
        if (res.request.status === 401) {
            // alert('enter')
            CommonAjaxRefreshToken(REFRESH_TOKEN_URL).then(res => {
                if (res !== '' && res !== undefined && res !== null) {
                    if (res.errorMessage === 'Invalid Token ') {
                        store.dispatch({ type: "HIDE_SPINNER" })
                        Sweetalert("Your Session has Expired!. hi", "error").then(function () {
                            ClearLocalStorage()
                            store.dispatch({ type: LOGOUT })

                            // window.location.href = LOGIN_PAGE_URL
                            store.dispatch({ type: "HIDE_SPINNER" })

                        })
                    }
                    else {
                        var mainAppguest = createGuest(LOGIN_DOMAIN);
                        mainAppguest.set('token', JSON.stringify(res.access_token), function (_error, _data) {
                        });
                        mainAppguest.set('refresh_token', JSON.stringify(res.refresh_token), function (_error, _data) {
                        });
                        localStorage.setItem('token', JSON.stringify(res.access_token))
                        localStorage.setItem('refresh_token', JSON.stringify(res.refresh_token))

                        store.dispatch({ type: 'SHOW_SPINNER' });
                        setTimeout(() => {
                            store.dispatch({ type: "HIDE_SPINNER" })
                            // console.log('Hello, World!')

                        }, 25000);

                        // Sweetalert("Please Click Ok to Continue", "info").then(function () {
                        //     Global_Constants.history.go(0)
                        // })
                    }
                } else {
                    // if (err.response.status === 401) {
                    store.dispatch({ type: "HIDE_SPINNER" })
                    Sweetalert("Your Session has Expired!.", "error").then(function () {
                        ClearLocalStorage()
                        store.dispatch({ type: LOGOUT })
                        // window.location.href = LOGIN_PAGE_URL
                    })
                    // }
                }
            })
        }
        else if (res.request.status === 403) {
            errorMessage = "Forbidden Access"
        }
        else if (res.request.status === 500) {
            if (res.response.data.errorMessage !== null && res.response.data.errorMessage !== undefined && res.response.data.errorMessage.length > 0) {
                Sweetalert(errorMessage, 'warning')
            }
        }
        else if ((res.request.status === 404) || (res.request.status === 400)) {
            if (res.response.data.errorMessage !== null && res.response.data.errorMessage !== undefined && res.response.data.errorMessage.length > 0) {
                errorMessage = res.response.data.errorMessage;
            }
        }
    }
    else { errorMessage = "Something Went Wrong. Please Try Again"; }
    store.dispatch({ type: "HIDE_SPINNER" })
    Sweetalert(errorMessage, 'warning')

}
