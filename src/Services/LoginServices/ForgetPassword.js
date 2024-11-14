import React, { useRef, useState } from "react";
import 'bootstrap/dist/css/bootstrap.min.css';
import * as HERBUI from "react-bootstrap";
import { Field, Formik } from 'formik';
import * as Yup from 'yup';
import Swal from "sweetalert2";
import axios from 'axios';
import { useDispatch } from "react-redux";
import {
    Button,
    Card,
    Col,
    Container,
    Form,
    Modal,
    Row,
    InputGroup,
} from "react-bootstrap";
import masterService from "../CommonServices/masterService";
import { LOGIN_DASHBOARD_URL } from "../../Components/utils/URL/UIURLS";
import { OnlyNumbers, showNotification } from "../CommonServices/commonFunctions";
import { API_URL } from "../CommonServices/ConfigService";

export default function ForgetPassword() {
    const ref = useRef(null);
    const [name, setName] = useState("Get OTP")
    const [otpflag, setOtpflag] = useState(false);
    const [zeroCheck, setNonZeroCkeck] = useState({ mobileNo: false });
    const dispatch = useDispatch()
    const [forgotPasswordInitialValues, setForgotPasswordInitialValues] = useState(
        {
            userId: '',
            name: '',
            mobileNo: '',
            email: '',
            enteredOtp: '',
            secureKey: '',
            showOtp: otpflag
        }
    );
    const [disabledFlags] = useState({ "name": true, "mobileNo": false, "email": false, "otp": false, "save": true })

    const SaveUpdateMobileNumber = (values) => {
        // let params =
        //     { "username": values.userId, "mobileNo": values.mobileNo, "email": values.email }
        console.log("valuyes---", values)
        const formData = {
            userId: values?.userId,
            smsText: "",
            templateId: "",
            smsChannel: "CDAC",
            smsHitFrom: "",
        }
        if (otpflag === false) {
            // CommonAjaxPostRequest(LOGIN_API_URL + 'forgotpasswordverification/submit', params, dispatch).then(res => {

            masterService.SaveForgotpasswordverification(formData).then(res => {
                if (res) {
                    if (res?.data?.status === "success") {
                        Swal.fire({ text: res?.data?.message, icon: 'success', confirmButtonColor: '#3085d6', });
                        setOtpflag(true)
                        setName("Submit")
                        setForgotPasswordInitialValues({ ...forgotPasswordInitialValues, secureKey: res?.data?.secureKey, showOtp: true })
                    }
                    else if (res?.data?.status === "error") {
                        Swal.fire({ text: res?.data?.message, icon: 'warning', confirmButtonColor: '#3085d6', });
                    }
                }
            })
        }
        else {
            let params = { userId: values.userId, otp: values.enteredOtp, secureKey: values.secureKey }
            // CommonAjaxPostRequest(LOGIN_API_URL + 'forgotpasswordverification/otp/submit', params, dispatch).then(res => {
            let SaveOtpForgotpasswordverification = axios.create()
            SaveOtpForgotpasswordverification.post(API_URL + '/forgotpasswordverification/otp/submit', params)?.then(res => {
                // masterService.SaveOtpForgotpasswordverification(params).then(res => {
                if (res) {
                    if (res?.data?.SCODE === "01") {
                        Swal.fire({ text: res?.data?.SDESC, icon: 'success', confirmButtonColor: '#3085d6', confirmButtonText: "Ok", })
                            .then(function (isConfirm) {
                                if (isConfirm.value) {
                                    window.location.href = LOGIN_DASHBOARD_URL
                                }
                            });
                        setOtpflag(false)
                    }
                    else if (res?.data?.SCODE === "02") {
                        Swal.fire({ text: res?.data?.SDESC, icon: 'warning', confirmButtonColor: '#3085d6', });
                        setForgotPasswordInitialValues({ ...forgotPasswordInitialValues, secureKey: res?.data?.secureKey, showOtp: true })
                        if (res?.data?.limit === "6") {
                            setOtpflag(false)
                            setName("Get OTP")
                            document.getElementById("enteredOtp").value = ""
                            ref.current.value = '';
                        }
                    }
                }
            })
        }
    }
    let regex = /^\d+$/
    const getDetails = (e) => {
        let params = { "userId": e.target.value }
        if (e.target.value !== '') {
            // if (regex.test(e.target.value)) {
            // CommonAjaxPostRequest(API_URL + "/forgotpassworddetailsverification", params, dispatch).then(res => {
            let forgetPasswordCheck = axios.create()
            forgetPasswordCheck.post(API_URL + '/forgotpassworddetailsverification', params)?.then(res => {
                // masterService.forgetPasswordCheck(params).then(res => {
                if (res?.data?.SCODE === "01") {
                    setForgotPasswordInitialValues({ ...forgotPasswordInitialValues, userId: e.target.value, name: res?.data?.name, mobileNo: res?.data?.mobileNo, email: res?.data?.email })
                    if (parseInt(res?.data?.mobileNo) === 0) {
                        console.log("in if === of forgotpassworddetailsverification ");
                        setNonZeroCkeck({ ...zeroCheck, mobileNo: false })
                    }
                    else {
                        console.log("in else of forgotpassworddetailsverification ", disabledFlags.save, zeroCheck.mobileNo);

                        setNonZeroCkeck({ ...zeroCheck, mobileNo: true })
                    }
                }

                else if (res?.data?.SCODE === "02") {
                    Swal.fire({ text: res?.data?.SDESC, icon: 'warning', confirmButtonColor: '#3085d6', });
                }
            })
            // }
            // else {
            //     Swal.fire({ text: "Only Numbers are allowed", icon: 'warning', confirmButtonColor: '#3085d6', });
            //     setForgotPasswordInitialValues({ ...forgotPasswordInitialValues, userId: "", name: '', mobileNo: '', email: '' })
            // }
            // CommonAjaxGetRequestWithOutParamsWithOutAuthorization(LOGIN_API_BASE_URL + "forgotpassworddetailsverification/" + e.target.value,dispatch).then(res => {

        }
        else {
            Swal.fire({ text: "Cfms Id Should Not be Empty", icon: 'warning', confirmButtonColor: '#3085d6', });
        }
    }
    const userIdOnChange = (e) => {
        if (OnlyNumbers(e.target.value)) {
            if (e.target.value !== "") {
                if (regex.test(e.target.value)) {
                    setForgotPasswordInitialValues({ ...forgotPasswordInitialValues, userId: e.target.value, name: '', mobileNo: '', email: '' })
                    setNonZeroCkeck({ ...zeroCheck, mobileNo: false })
                }
                else {
                    Swal.fire({ text: "Only Numbers are allowed", icon: 'warning', confirmButtonColor: '#3085d6', });
                    setForgotPasswordInitialValues({ ...forgotPasswordInitialValues, userId: "", name: '', mobileNo: '', email: '' })
                }
            }
        }
        else {
            setForgotPasswordInitialValues({ ...forgotPasswordInitialValues, userId: e.target.value, name: '', mobileNo: '', email: '' })
        }
    }
    return (
        <>

            <div className="main_section"> </div>

            <Container fluid className="total-body">
                <div className='dispatch mt-5'>
                    <h1>Forgot Password</h1>
                </div>
            </Container>
            <Container fluid className="p-3 p-md-4 p-lg-5  form-container">
                <HERBUI.Col xs={12} sm={12} md={12} lg={6} xl={6} xxl={6}>
                    <Formik
                        initialValues={forgotPasswordInitialValues} enableReinitialize={true}
                        validationSchema={Yup.object().shape({
                            // userId: Yup.string().required('required'),
                            userId: Yup.string().required('Required'),
                            showOtp: Yup.boolean(),
                            enteredOtp: Yup.string().when('showOtp', {
                                is: true,
                                then: Yup.string().required('required')
                            }),
                        })}
                        onSubmit={(values) => {
                            SaveUpdateMobileNumber(values);
                        }}>
                        {({ errors, values, touched, handleChange, handleBlur, handleSubmit, setFieldValue }) => {
                            return (
                                <div className="empDiv">
                                    <form noValidate name="customForm" onSubmit={handleSubmit}>
                                        <HERBUI.Row>
                                            <HERBUI.Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                                                <HERBUI.InputGroup className="mb-4p5">
                                                    <span className="label-text-style"><b>User Id:</b><span className="text-danger">*</span></span>
                                                    <Field type="text" placeholder="User Id" name="userId"
                                                        value={values?.userId}

                                                        onChange={(e) => {
                                                            handleChange(e)
                                                            setFieldValue("userId", e.target.value)
                                                        }}
                                                        onBlur={(e) => {
                                                            if (e.target.value === null || e.target.value === '') {
                                                                showNotification('error', 'Please Enter User Id')
                                                            }
                                                            else {
                                                                getDetails(e)
                                                            }

                                                        }}
                                                        className={(touched.userId && errors.userId) ? 'form-control is-invalid' : 'form-control'} />
                                                    {touched.userId && errors.userId ? (
                                                        <div className="invalid-feedback">{errors.userId}</div>
                                                    ) : null}
                                                </HERBUI.InputGroup>
                                            </HERBUI.Col>
                                            <HERBUI.Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                                                <HERBUI.InputGroup className="mb-4p5">
                                                    <span className="label-text-style"><b>Employee Name:</b></span>
                                                    <Field type="text" placeholder="User Name" name="name"
                                                        value={values?.name} maxLength="35" disabled={true}
                                                        className={(touched.name && errors.name) ? 'form-control is-invalid' : 'form-control'} />
                                                    {touched.name && errors.name ? (
                                                        <div className="invalid-feedback">{errors.name}</div>
                                                    ) : null}
                                                </HERBUI.InputGroup>
                                            </HERBUI.Col>
                                            <HERBUI.Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                                                <HERBUI.InputGroup className="mb-4p5">
                                                    <span className="label-text-style"><b>Mobile No:</b></span>
                                                    <Field type="text" placeholder="User Mobile No" name="mobileNo"
                                                        value={values?.mobileNo}
                                                        maxLength="10" disabled={true}
                                                        className={(touched.mobileNo && errors.mobileNo) ? 'form-control is-invalid' : 'form-control'} />
                                                    {touched.mobileNo && errors.mobileNo ? (
                                                        <div className="invalid-feedback">{errors.mobileNo}</div>
                                                    ) : null}
                                                </HERBUI.InputGroup>
                                            </HERBUI.Col>

                                            {/* <HERBUI.Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                                                    <HERBUI.InputGroup className="mb-4p5">
                                                        <span className="label-text-style"><b>Email Id:</b></span>
                                                        <Field type="text" placeholder="Email Id" name="email"
                                                            value={values?.email}
                                                            maxLength="50"
                                                            disabled={true}
                                                            className={(touched.email && errors.email) ? 'form-control is-invalid' : 'form-control'} />
                                                        {touched.email && errors.email ? (
                                                            <div className="invalid-feedback">{errors.email}</div>
                                                        ) : null}
                                                    </HERBUI.InputGroup>
                                                </HERBUI.Col> */}
                                            <Field type="hidden" name="showOtp" value={otpflag}>
                                            </Field>
                                            {otpflag && <HERBUI.Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                                                <HERBUI.InputGroup className="mb-4p5">
                                                    <span className="label-text-style"><b>OTP:</b></span>
                                                    <input type="text" placeholder="Enter OTP" name="enteredOtp" id="enteredOtp" maxLength="6"

                                                        onChange={(e) => {
                                                            if (OnlyNumbers(e.target.value)) {
                                                                handleChange(e)
                                                            }
                                                        }}
                                                        ref={ref} //value={document.getElementById("enteredOtp").value} 
                                                        className={(touched.enteredOtp && errors.enteredOtp) ? 'form-control is-invalid' : 'form-control'} />
                                                    {touched.enteredOtp && errors.enteredOtp ? (
                                                        <div className="invalid-feedback">{errors.enteredOtp}</div>
                                                    ) : null}
                                                </HERBUI.InputGroup>
                                            </HERBUI.Col>}
                                        </HERBUI.Row>

                                        <Field type="hidden" value="userId" />
                                        <HERBUI.Row className=" mb-5"></HERBUI.Row>
                                        <>
                                            {
                                                disabledFlags.save === true &&
                                                <HERBUI.Row className=" mb-3">
                                                    {/* <HERBUI.Col xs={12} sm={12} md={12} lg={8} xl={8} xxl={8}>
                                                        &nbsp;
                                                    </HERBUI.Col> */}
                                                    {
                                                        zeroCheck.mobileNo === true &&
                                                        <HERBUI.Col xs={12} sm={12} md={12} lg={4} xl={4} xxl={4}>
                                                            <div className="d-grid gap-2">
                                                                <button type="submit" className="btn btn-success">{name}</button>
                                                            </div>
                                                        </HERBUI.Col>

                                                    }
                                                    {
                                                        parseInt(forgotPasswordInitialValues.mobileNo) === 0 &&
                                                        <HERBUI.Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                                                            <div className="alert alert-success2">
                                                                <p><strong>Please Update Mobile Number &amp; Email Id <br />
                                                                </strong></p>
                                                            </div>
                                                        </HERBUI.Col>

                                                    }
                                                </HERBUI.Row>}
                                        </>

                                    </form>
                                </div>
                            );
                        }}
                    </Formik>

                </HERBUI.Col>
            </Container>
            {/* <Footer /> */}
        </>
    )
}