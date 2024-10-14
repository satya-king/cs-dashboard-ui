/* eslint-disable no-unreachable */
import Swal from 'sweetalert2';

var createGuest = require("cross-domain-storage/guest");

export function fetchDataFromCrossDomainGuest(key) {
    var mainAppguest = null
    return new Promise((resolve, _reject) => {
        mainAppguest = createGuest('https://test.nidhi.apcfss.in');
        mainAppguest.get(key, function (error, value) {
            if (value !== "undefined") {
                localStorage.setItem(key, value);
                return resolve(JSON.parse(value || '')); // fulfilled
            } else {
                localStorage.setItem(key, "");
                return resolve("");
            }
        })
    });
}

export const errorAlertWithRedirection = (errorMessage) => {
    console.log(' hi iam in common error alert with redirection function')

    Swal.fire({
        icon: 'error',
        text: errorMessage,
        confirmButtonText: 'Ok',
        confirmButtonClass: "swal-button--confirm"
    }).then(function () {
        localStorage.clear();
        //   window.location.href = LOGIN_PAGE_URL;
        window.location.href = 'https://test.nidhi.apcfss.in/login';
    });
}

