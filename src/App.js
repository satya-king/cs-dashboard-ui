import axios from 'axios';
import 'bootstrap/dist/css/bootstrap.min.css';
import React, { useEffect, useState } from "react";
import 'react-notifications/lib/notifications.css';
import { Provider } from 'react-redux';
import { Route, useHistory } from 'react-router';
import 'react-toastify/dist/ReactToastify.css';
import './App.css';
import './Assets/Styles/csdash.css';
import RouteShield from './Components/utils/routes/RouteShield';
import { reduxStore } from './Components/utils/store/store';
import { fetchDataFromCrossDomainGuest } from './Services/CommonServices/CommonAjaxApiUtils';
import { Global_Constants } from './Services/CommonServices/commonFunctions';
import Loader from './Services/Loader';
import LocalLoginPage from './Services/LoginServices/LocalLoginPage';


// import { ProSidebarProvider } from 'your-library'; // Adjust the import based on your actual library
import { ProSidebarProvider } from 'react-pro-sidebar'; // Adjust the import based on your actual library




export const store = reduxStore;
const { dispatch, getState } = store;

axios.interceptors.request.use(function (config) {
  dispatch({ type: 'SHOW_SPINNER' });
}, function (error) {
  return Promise.reject(error);
});

axios.interceptors.response.use(function (response) {
  dispatch({ type: 'HIDE_SPINNER' });
  return response;
}, function (error) {
  return Promise.reject(error);
})


function AdminGuardedRoute(user) {
  return function ({ component: Component, ...rest }) {
    return (
      <Route
        {...rest}
        render={props => (user ? <Component {...props} /> : "")}
      />
    );
  };
}
const App = () => {
  const [loggedIn, setLoggedIn] = useState(false)
  const history = useHistory()


  let token = ""

  async function getDetailsFromLogin() {
    token = await fetchDataFromCrossDomainGuest('token')
    localStorage.setItem('token', token);
    let displayName = await fetchDataFromCrossDomainGuest('displayName')
    localStorage.setItem('displayName', displayName)
    let userName = await fetchDataFromCrossDomainGuest('userName')
    localStorage.setItem('userName', userName)
    if (token !== "") {
      setLoggedIn(true)
    }
    dispatch({ type: 'HIDE_SPINNER' });
  }

  async function getDetailsFromLoginLocal() {
    dispatch({ type: 'SHOW_SPINNER' });
    let token = localStorage.getItem("token");
    if (token !== null && token !== "" && token !== undefined) {
      setLoggedIn(true)
    } else {
      setLoggedIn(false)
    }
    dispatch({ type: 'HIDE_SPINNER' });
  }

  const AdminRoute = AdminGuardedRoute(loggedIn);
  Global_Constants.history = history

  useEffect(() => {
    getDetailsFromLoginLocal()
  }, [])

  return (
    <>
      {/* <ProSidebarProvider>
        <SideBarMenu />
      </ProSidebarProvider> */}
      <ProSidebarProvider>
        <Provider store={store}>
          {loggedIn ? (<><RouteShield AdminRoute={AdminRoute} /> </>) : (localStorage.getItem('token') ? <><Loader /> </> : <LocalLoginPage setLoggedIn={setLoggedIn} loggedIn={loggedIn} />)}
        </Provider>
      </ProSidebarProvider>
    </>
  );
}

export default App;
