import axios from 'axios';
import { Formik } from 'formik';
import React, { useState } from 'react';
import { Alert, Button, Card, Col, Container, InputGroup, Row } from 'react-bootstrap';
import { HiEye, HiEyeOff } from 'react-icons/hi';
import { useHistory } from "react-router-dom";
import * as Yup from 'yup';
import '../../Assets/Styles/csdash.css'
import NewsTicker from "./newsticker";


import { Popconfirm } from 'antd';
import { API_URL } from '../CommonServices/ConfigService';
import { MdOutlinePersonOutline } from 'react-icons/md';
import { BsFillPersonFill } from 'react-icons/bs';
import { RiLockPasswordFill } from 'react-icons/ri';
import ForgetPassword from './ForgetPassword';
const LocalLoginPage = ({ setLoggedIn, loggedIn }) => {
    const history = useHistory();
    const [errorMsg, setErrorMsg] = useState("")
    const [showErrorMsg, setShowErrorMsg] = useState(false)
    const [IsforgotPassword, setForgotPassword] = useState(false)
    const [passwordInputType, setPasswordInpuType] = useState('password')


    const newsItems = [
        "This section can be used to provide ongoing activities so that Departments can perform necessary action",
        // "A.P. State Housing Corporation Limited (APSHCL) was incorporated on 5th July 1979 under Companies Act. APSHCL aims to bring dignity to each and every BPL family by assisting them, both financially and technically, for construction of permanent (pucca) houses.",
        // "A.P. State Housing Corporation Limited (APSHCL) was incorporated on 5th July 1979 under Companies Act. APSHCL aims to bring dignity to each and every BPL family by assisting them, both financially and technically, for construction of permanent (pucca) houses.",
        // "A.P. State Housing Corporation Limited (APSHCL) was incorporated on 5th July 1979 under Companies Act. APSHCL aims to bring dignity to each and every BPL family by assisting them, both financially and technically, for construction of permanent (pucca) houses.",
        // "A.P. State Housing Corporation Limited (APSHCL) was incorporated on 5th July 1979 under Companies Act. APSHCL aims to bring dignity to each and every BPL family by assisting them, both financially and technically, for construction of permanent (pucca) houses.",
    ];


    return (
        <>
            {
                IsforgotPassword ?
                    <ForgetPassword />
                    // <p>ForgetPassword</p>
                    :
                    <div>
                        <Formik
                            initialValues={{
                                username: '',
                                password: '',
                                submit: null,
                                captcha: '',
                            }}
                            validationSchema={Yup.object().shape({
                                username: Yup.string().max(30).min(2).required('Username is required'),
                                password: Yup.string().max(20).min(6).required('Password is required'),

                            })}
                            onSubmit={async (values, { setErrors, setStatus, setSubmitting }) => {



                                const userData = { 'username': values['username'], 'password': values['password'] }

                                let loginAxios = axios.create()
                                loginAxios.post(API_URL + '/auth/authenticate', userData)?.then(response => {
                                    console.log("REsponseStatus----", response.status)
                                    console.log("REsponse Body ---->> ", response)
                                    if (response.status === 200) {
                                        let jsonData = response.data;
                                        jsonData["userId"] = values.username;
                                        localStorage.setItem("token", response.data.access_token)
                                        localStorage.setItem("refreshToken", response.data.refresh_token)
                                        localStorage.setItem("districtCode", response.data.districtCode)
                                        localStorage.setItem("deptCode", response.data.deptCode)
                                        localStorage.setItem("loginName", response.data.loginName)
                                        localStorage.setItem("officerName", response.data.officerName)
                                        localStorage.setItem("roleId", response.data.roleId)
                                        localStorage.setItem("userId", response.data.userId)
                                        localStorage.setItem("mobileNo", response.data.mobileNo)
                                        localStorage.setItem("userSerialNo", response.data.userSerialNo)

                                        if (response.data.access_token !== "") {
                                            setLoggedIn(true)
                                            history.push("/home")
                                        }


                                    } else {
                                        setShowErrorMsg(true)
                                        setErrorMsg("InValid Username or Password")
                                        setStatus({ success: false });
                                        setErrors({ submit: response.data.error_description });
                                        setSubmitting(false);
                                    }
                                }).catch(function (error) {
                                    console.log("error", error)
                                    console.log("error", error.response)
                                    // onRefresh()
                                    let msg = "Invalid credentials";
                                    if (error.response) {
                                        if (error.response.status === 401) {
                                            msg = error.response.data.error_description;
                                        }
                                        else if (error.response.status === 403) {
                                            msg = error.response?.data

                                        }
                                    }

                                    setStatus({ success: false });
                                    setErrors({ submit: msg });
                                    setSubmitting(false);
                                });


                            }}
                        >
                            {({ errors, handleBlur, handleChange, handleSubmit, isSubmitting, touched, values }) => (
                                <>
                                    <section className='cs-part'>
                                        <Container fluid>
                                            <Row>
                                                <Col xxl={7} xl={7} lg={7} md={12} sm={12} xs={12} className='left-col d-block position-relative'>
                                                    <div className='d-flex justify-content-between'>

                                                        <div className='reports-logo position-relative d-none d-lg-block'>
                                                            <div className='d-flex'>
                                                                <img src="../../../ap.png" alt="AP_Logo" className='aplogo' />
                                                                <div className='my-auto'>
                                                                    {/* <p>CS Review Reports</p> */}
                                                                    {/* <p>Government of AP</p> */}
                                                                </div>
                                                            </div>
                                                        </div>
                                                        <div className='mt-3 me-4'><img src="../../../cm-img.png" alt="AP_cm" className='ap CM' width='460' /></div>
                                                        {/* <div className='mt-3 me-4'><img src="../../../cm-img.png" alt="AP_cm" className='ap CM' width='300' /></div> */}
                                                    </div>

                                                    {/* <div className='left-col-part'>
                                                        <img src="../CBN.png" alt="login-img" className='img-fluid' /> */}
                                                    {/* <img src="../login-img2.gif" alt="login-img" className='img-fluid' /> */}
                                                    {/* </div> */}

                                                    {/* <div className='left-col-part'>
                                                        <h1>Welcome<br />to<br />Chief Secretary Review Reports</h1>
                                                    </div> */}

                                                    <Row className="mt-5">
                                                        <h1 className="noto-serif-ahom-regular" style={{ fontSize: '4em' }}>
                                                            Welcome <br />to<br /> Chief Secretary - Review Reports
                                                        </h1>
                                                    </Row>





                                                    {/* <div className="latest text-white">
                                                        <Row>
                                                            <Col xs={12} sm={12} md={3} lg={3} xl={3} xxl={3} className="latest-col1">
                                                                <div className="notification-head">
                                                                    <h5>Latest<br></br>Updates</h5>
                                                                </div>
                                                            </Col>
                                                            <Col xs={12} sm={12} md={9} lg={9} xl={9} xxl={9} className="latest-col2">
                                                                <NewsTicker news={newsItems} interval={3000} />
                                                            </Col>
                                                        </Row>
                                                    </div> */}


                                                    <div className='brand-text d-block d-lg-none'>
                                                        <div className='d-flex'>
                                                            <p>Designed and Developed by</p>
                                                            <a href='https://apcfss.in/' target='_blank'><img src='../apcfss-logo.svg' className='img-fluid' /></a>
                                                        </div>
                                                    </div>
                                                </Col>
                                                <Col xxl={5} xl={5} lg={5} md={12} sm={12} xs={12} className='rightside-login-part position-relative'>
                                                    <div className='d-flex justify-content-between d-block d-lg-none w-100'>

                                                        <div className='reports-logo position-relative d-none d-lg-block'>
                                                            <div className='d-flex'>
                                                                <img src="../../../ap.png" alt="AP_Logo" className='aplogo' />
                                                                <div className='my-auto'>
                                                                    <p>CS Review Reports</p>
                                                                </div>
                                                            </div>
                                                        </div>
                                                        <div className='mt-3 me-4'><img src="../../../cm-img.png" alt="AP_cm" className='ap CM' width='300' /></div>
                                                    </div>
                                                    <div className='reports-logo d-block d-lg-none'>
                                                        <div className='d-flex'>
                                                            <img src="../../../ap.png" alt="AP_Logo" className='aplogo' />
                                                            <div className='my-auto'>
                                                                <p>CS Review Reports</p>
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <div className="text-center login-cs">
                                                        <form noValidate onSubmit={handleSubmit}>
                                                            <p className="text-left mt-4 sign-in-text"> Sign in</p>
                                                            <p className='hello-text'>Hello! Let's get Started</p>
                                                            <InputGroup>
                                                                <div className='input-field d-flex w-100 mb-4'>
                                                                    <InputGroup.Text>
                                                                        <BsFillPersonFill size={22} />
                                                                    </InputGroup.Text>
                                                                    <input
                                                                        className="form-control"
                                                                        error={touched.username && errors.username}
                                                                        placeholder="User Name" name="username"
                                                                        onChange={handleChange}
                                                                        type="text"
                                                                        value={values.username}
                                                                        maxLength={30} />
                                                                </div>
                                                                {touched.username && errors.username && <small className="text-danger form-text">{errors.username}</small>}
                                                            </InputGroup>
                                                            <InputGroup>
                                                                <div className='input-field d-flex w-100 mb-4'>
                                                                    <InputGroup.Text>
                                                                        <RiLockPasswordFill size={22} />
                                                                    </InputGroup.Text>
                                                                    <input
                                                                        className="form-control"
                                                                        error={touched.password && errors.password}
                                                                        placeholder="Password"
                                                                        name="password"
                                                                        onBlur={handleBlur}
                                                                        onChange={handleChange}
                                                                        type={passwordInputType}
                                                                        minLength={6}
                                                                        maxLength={20}
                                                                        style={{ borderRight: 'none' }}
                                                                    />
                                                                    <InputGroup.Text className='eye-box'>
                                                                        <button
                                                                            type="button"
                                                                            style={{ border: "none", backgroundColor: "transparent" }}
                                                                            onClick={e => {
                                                                                if (passwordInputType === 'text') {
                                                                                    setPasswordInpuType('password')
                                                                                } else {
                                                                                    setPasswordInpuType('text')
                                                                                }
                                                                            }}>
                                                                            {passwordInputType === 'password' ?
                                                                                <HiEyeOff /> : <HiEye />}
                                                                        </button>
                                                                    </InputGroup.Text>
                                                                </div>
                                                                {touched.password && errors.password && <small className="text-danger form-text">{errors.password}</small>}
                                                            </InputGroup>
                                                            {errors.submit && (<Alert variant="danger">{errors.submit}</Alert>)}
                                                            <Button className="btn btn-dark btn-lg login-btn" disabled={isSubmitting} type="submit">Login</Button>
                                                        </form>
                                                        <div className="d-flex justify-content-end mt-2">
                                                            <a href="#!" className="link-secondary text-decoration-none">
                                                                <Popconfirm
                                                                    title={"Proceed to Forgot Password?"}
                                                                    placement="bottom"
                                                                    onConfirm={() => {
                                                                        setForgotPassword(true)
                                                                    }}
                                                                    okText="Yes"
                                                                    cancelText="No"
                                                                >
                                                                    <div className='text-center'>
                                                                        <a className='forgot-pass' onClick={() => {
                                                                        }} href='#' style={{ textDecoration: 'none' }}>
                                                                            Forgot Password ?
                                                                        </a>
                                                                    </div>
                                                                </Popconfirm>
                                                            </a>
                                                        </div>
                                                    </div>
                                                    <div className='brand-text d-none d-lg-block'>
                                                        <div className='d-flex'>
                                                            <p>Designed and Developed by</p>
                                                            <a href='https://apcfss.in/' target='_blank'><img src='../apcfss-logo.svg' className='img-fluid' /></a>
                                                        </div>
                                                    </div>
                                                </Col>
                                            </Row>
                                        </Container>
                                    </section>
                                </>
                            )}
                        </Formik >
                    </div >
            }

        </>
    );
}

export default LocalLoginPage

