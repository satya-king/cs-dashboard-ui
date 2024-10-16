import axios from 'axios';
import { Formik } from 'formik';
import React, { useState } from 'react';
import { Alert, Button, Card, Col, Container, InputGroup, Row } from 'react-bootstrap';
import { HiEye, HiEyeOff } from 'react-icons/hi';
import { useHistory } from "react-router-dom";
import * as Yup from 'yup';
import '../../Assets/Styles/csdash.css'


import { Popconfirm } from 'antd';
import { API_URL } from '../CommonServices/ConfigService';
import { MdOutlinePersonOutline } from 'react-icons/md';
import { BsFillPersonFill } from 'react-icons/bs';
import { RiLockPasswordFill } from 'react-icons/ri';
const LocalLoginPage = ({ setLoggedIn, loggedIn }) => {
    const history = useHistory();
    const [errorMsg, setErrorMsg] = useState("")
    const [showErrorMsg, setShowErrorMsg] = useState(false)
    const [IsforgotPassword, setForgotPassword] = useState(false)
    const [passwordInputType, setPasswordInpuType] = useState('password')





    return (
        <>
            {
                IsforgotPassword ?
                    // <ForgetPassword />
                    <p>ForgetPassword</p>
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
                                username: Yup.string().max(30).min(6).required('Username is required'),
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
                                    <Container style={{ marginTop: '4rem' }}>
                                        {/* <Row className='d-flex justify-content-center'> */}
                                        <Col xs={12} md={12} lg={12} xl={12} xxl={12}>
                                            <Card className="border-light-subtle shadow-sm"
                                                style={{ backgroundImage: 'linear-gradient(-225deg, #ffc107 0%, #fff3cd 48%, #cb0013 100%)' }}>
                                                {/* backgroundImage: 'linear-gradient(-225deg, #5D9FFF 0%, #B8DCFF 48%, #6BBBFF 100%)' */}

                                                <Row className='g-0' >
                                                   {/* <div className="col-12 col-md-6 ">
                                                        <div className="d-flex align-items-center justify-content-center h-100">
                                                            <div className="col-10 col-xl-8 py-3">
                                                                <img src='../../../indian_emblem.png' alt="EMB" width="40" height="60" className='mx-2' />
                                                                <img src='../../../csdash_logo.png' alt="CSDASH" width="60" height="60" />
                                                                <hr className="border-primary-subtle mb-4" />
                                                                <h2 className="h1 mb-4">Cutting out middlemen. Putting more into the hands of beneficiaries</h2>
                                                                <p className="lead m-0">Amount Transfered to beneficiaries via CSDASH increasing, Leakages Decreasing.</p>
                                                            </div>
                                                        </div>
                                                    </div>*/}
                                                    {/* <div className="col-lg-6 img-box">
                                                            <img src="assets/images/login-banner.png" alt="" />
                                                        </div> */}
                                                    <Col xs={12} md={6} lg={6} xl={6} xxl={6} className='d-flex align-items-center justify-content-center'>
                                                        <div className="col-12 col-lg-11 col-xl-10">
                                                            <div className="card-body p-3 p-md-4 p-xl-5">
                                                                <Row>
                                                                    <Col xs={12} md={12} lg={12} xl={12} xxl={12}>
                                                                        <div className="text-center mb-4">
                                                                            <img src="../../../ap.png" alt="AP_Logo" className='aplogo' />
                                                                        </div>
                                                                        {/* <h4 className="text-center"> Welcome back to AP-CSDASH! </h4> */}
                                                                    </Col>
                                                                </Row>
                                                                <Row>
                                                                    <Col xs={12} md={12} lg={12} xl={12} xxl={12}>
                                                                        <p className="text-center mt-4 mb-5"> Sign in with your credentials</p>
                                                                    </Col>
                                                                </Row>

                                                                <form noValidate onSubmit={handleSubmit}>
                                                                    <Row className='gy-3 overflow-hidden'>
                                                                        <Col xs={12} md={12} lg={12} xl={12} xxl={12}>
                                                                            <InputGroup>
                                                                                <div className='input-field d-flex w-100'>
                                                                                    <InputGroup.Text>
                                                                                        <BsFillPersonFill size={22} />
                                                                                    </InputGroup.Text>
                                                                                    <input
                                                                                        className="form-control"
                                                                                        error={touched.username && errors.username}
                                                                                        placeholder="Enter User Name"
                                                                                        name="username"
                                                                                        // onBlur={onUserBlur}
                                                                                        onChange={handleChange}
                                                                                        type="text"
                                                                                        value={values.username}
                                                                                        maxLength={30}
                                                                                    />
                                                                                </div>
                                                                                {touched.username && errors.username && <small className="text-danger form-text">{errors.username}</small>}
                                                                            </InputGroup>
                                                                        </Col>

                                                                        <Col xs={12} md={12} lg={12} xl={12} xxl={12}>
                                                                            <InputGroup>
                                                                                <div className='input-field d-flex w-100'>
                                                                                    <InputGroup.Text>
                                                                                        <RiLockPasswordFill size={22} />
                                                                                    </InputGroup.Text>
                                                                                    <input
                                                                                        className="form-control"
                                                                                        error={touched.password && errors.password}
                                                                                        placeholder="Enter the Password"
                                                                                        name="password"
                                                                                        onBlur={handleBlur}
                                                                                        onChange={handleChange}
                                                                                        type={passwordInputType}
                                                                                        minLength={6}
                                                                                        maxLength={20}
                                                                                    />
                                                                                    <InputGroup.Text>
                                                                                        <span onClick={e => {
                                                                                            if (passwordInputType === 'text') {
                                                                                                setPasswordInpuType('password')
                                                                                            } else {
                                                                                                setPasswordInpuType('text')
                                                                                            }
                                                                                        }}>
                                                                                            {passwordInputType === 'password' ?
                                                                                                <HiEyeOff /> : <HiEye />}
                                                                                        </span>
                                                                                    </InputGroup.Text>
                                                                                </div>
                                                                                {touched.password && errors.password && <small className="text-danger form-text">{errors.password}</small>}
                                                                            </InputGroup>
                                                                        </Col>
                                                                        {errors.submit && (<Alert variant="danger">{errors.submit}</Alert>)}

                                                                        <Col xs={12} md={12} lg={12} xl={12} xxl={12} className="d-grid">
                                                                            <Button className="btn btn-dark btn-lg" disabled={isSubmitting} type="submit">
                                                                                Log in now
                                                                            </Button>
                                                                        </Col>
                                                                    </Row>
                                                                </form>

                                                                <Row>
                                                                    <Col xs={12} md={12} lg={12} xl={12} xxl={12}>
                                                                        <div className="d-flex gap-2 gap-md-4 flex-column flex-md-row justify-content-md-center mt-5">
                                                                            <a href="#!" className="link-secondary text-decoration-none">
                                                                                <Popconfirm
                                                                                    title={"Are you sure want to submit?"}
                                                                                    placement="bottom"
                                                                                    onConfirm={() => {
                                                                                        setForgotPassword(true)
                                                                                    }}
                                                                                    okText="Yes"
                                                                                    cancelText="No"
                                                                                >
                                                                                    <div className='text-center'>
                                                                                        <a onClick={() => {
                                                                                        }} href='javascript:void(0)' style={{ textDecoration: 'none', color: 'blue' }}>
                                                                                            Forgot Password ?
                                                                                        </a>
                                                                                    </div>
                                                                                </Popconfirm>
                                                                            </a>
                                                                        </div>
                                                                    </Col>
                                                                </Row>
                                                            </div>
                                                        </div>
                                                    </Col>
                                                </Row>
                                            </Card>
                                        </Col>
                                        {/* </Row> */}
                                    </Container>
                                </>
                            )}
                        </Formik >
                    </div >
            }

        </>
    );
}

export default LocalLoginPage

