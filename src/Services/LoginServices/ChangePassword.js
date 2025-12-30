import 'bootstrap/dist/css/bootstrap.min.css';
import { Formik } from 'formik';
import React, { useRef, useState } from "react";
import { Container, InputGroup, Col, Row, Button } from "react-bootstrap";
import { useDispatch } from "react-redux";
import * as Yup from 'yup';
import { HiEye, HiEyeOff } from 'react-icons/hi';
import Sweetalert, { ClearLocalStorage, isValidPassword, showNotification } from '../CommonServices/commonFunctions';
import { LOGIN_DASHBOARD_URL } from '../../Components/utils/URL/UIURLS';
import FormHeader from '../../Components/Header/FormHeader';
import masterService from '../CommonServices/masterService';
const ChangePassword = () => {
    const ref = useRef(null);
    const [name, setName] = useState("Get OTP")
    const [otpflag, setOtpflag] = useState(false);
    const [zeroCheck, setNonZeroCkeck] = useState({ mobileNo: false });
    const dispatch = useDispatch()
    const [oldpasswordInputType, setOldPasswordInpuType] = useState('password')
    const [newpasswordInputType, setNewPasswordInpuType] = useState('password')
    const [confirmpasswordInputType, setConfirmPasswordInpuType] = useState('password')
    const [forgotPasswordInitialValues, setForgotPasswordInitialValues] = useState(
        {
            password: '',
            newPassword: '',
            confirmPassword: '',
        }
    );
    const SaveChangePassword = (values) => {
        let formData = { ...values }
        formData["username"] = localStorage?.getItem("userId")
        masterService.changePassword(formData).then(res => {

            if (res?.data?.status === "success") {
                Sweetalert("Password Updated Successfully.Please Re-Login to Continue", 'success').then(function (isConfirm) {
                    if (isConfirm.value) {
                        ClearLocalStorage()
                        window.location.href = LOGIN_DASHBOARD_URL
                    }
                })
                localStorage.setItem('token', JSON.stringify(res.data.access_token))
            }
            else {
                Sweetalert(res?.data?.message, 'error')
                setForgotPasswordInitialValues({ ...forgotPasswordInitialValues, password: "", newPassword: "", confirmPassword: "", })
            }



        })





    }

    return (
        <>

            <FormHeader formHeading="" className=""></FormHeader>
            {/* <Header /> */}
            <div className="main_section"> </div>

            <Container fluid className="total-body">
                <div className='dispatch mt-5'>
                    <p>Change Password</p>
                </div>
            </Container>
            <Container fluid className="p-3 p-md-4 p-lg-5  form-container">
                <Col xs={12} sm={12} md={12} lg={6} xl={6} xxl={6}>
                    <Formik
                        initialValues={forgotPasswordInitialValues} enableReinitialize={true}
                        validationSchema={Yup.object({
                            password: Yup.string().min(6).max(15).required("Required"),
                            newPassword: Yup.string().min(6).max(15)
                                .required("Required").test('same-as-old', 'New password cannot be same as old password', (value, { parent }) => parent.password !== value),
                            confirmPassword: Yup.string().min(6).max(15).required("Required").test('passwords-match', 'Invalid  password! Passwords must match', (value, { parent }) => parent.newPassword === value)
                        })}
                        onSubmit={(values, { resetForm }) => {
                            SaveChangePassword(values)
                        }}>
                        {({ errors, values, touched, handleChange, handleBlur, handleSubmit, setFieldValue, isSubmitting }) => {
                            return (
                                <div className="empDiv">
                                    <form noValidate onSubmit={handleSubmit}>
                                        <Row>
                                            <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12} className=''>
                                                <InputGroup className="mb-4p5">
                                                    <span className="label-text-style" htmlFor="caste"><b>Old Password:</b><span className="text-danger">*</span></span>
                                                    <input name="password" id='password' type={oldpasswordInputType} placeholder="old password" minLength={8} maxLength={15}
                                                        onChange={(e) => handleChange(e)}
                                                        className={(touched.password && errors.password) ? 'form-control is-invalid' : 'form-control'} />
                                                    &nbsp;
                                                    <InputGroup.Text>
                                                        <button
                                                            type="button"
                                                            style={{ border: "none", backgroundColor: "transparent" }}
                                                            onClick={e => {
                                                                if (oldpasswordInputType === 'text') {
                                                                    setOldPasswordInpuType('password')
                                                                } else {
                                                                    setOldPasswordInpuType('text')
                                                                }
                                                            }}>
                                                            {oldpasswordInputType === 'password' ?
                                                                <HiEyeOff /> : <HiEye />}
                                                        </button> </InputGroup.Text>
                                                    {touched.password && errors.password ? (
                                                        <div className="invalid-feedback">{errors.password}</div>
                                                    ) : null}
                                                </InputGroup>
                                            </Col>
                                        </Row>
                                        <Row>
                                            <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                                                <InputGroup className="mb-4p5">
                                                    <span className="label-text-style" htmlFor="caste"><b>New Password:</b><span className="text-danger">*</span></span>
                                                    <input name="newPassword" id="newPassword" placeholder="new password" minLength={8} maxLength={15}
                                                        onBlur={(e) => {
                                                            if (isValidPassword(e?.target?.value)) {
                                                                handleChange(e)
                                                            }
                                                            else {
                                                                showNotification("error", "Password must be at least one uppercase letter, one lowercase letter, one number and one special character")
                                                                setFieldValue("newPassword", "")
                                                            }

                                                        }
                                                        }
                                                        className={(touched.newPassword && errors.newPassword) ? 'form-control is-invalid' : 'form-control'} type={newpasswordInputType}
                                                    />
                                                    &nbsp;
                                                    <InputGroup.Text>
                                                        <button
                                                            type="button"
                                                            style={{ border: "none", backgroundColor: "transparent" }}
                                                            onClick={e => {
                                                                if (newpasswordInputType === 'text') {
                                                                    setNewPasswordInpuType('password')
                                                                } else {
                                                                    setNewPasswordInpuType('text')
                                                                }
                                                            }}>
                                                            {newpasswordInputType === 'password' ?
                                                                <HiEyeOff /> : <HiEye />}
                                                        </button> </InputGroup.Text>
                                                    {touched.newPassword && errors.newPassword ? (
                                                        <div className="invalid-feedback">{errors.newPassword}</div>
                                                    ) : null}
                                                </InputGroup>
                                            </Col>
                                        </Row>
                                        <Row>
                                            <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                                                <InputGroup className="mb-4p5">
                                                    <span className="label-text-style" htmlFor="caste"><b>Confirm Password:</b><span className="text-danger">*</span></span>
                                                    <input name="confirmPassword" id="confirmPassword" placeholder="confirm password" minLength={8} maxLength={15}
                                                        onChange={(e) => handleChange(e)}
                                                        className={(touched.confirmPassword && errors.confirmPassword) ? 'form-control is-invalid' : 'form-control'} type={confirmpasswordInputType} />
                                                    &nbsp;
                                                    <InputGroup.Text>
                                                        <button
                                                            type="button"
                                                            style={{ border: "none", backgroundColor: "transparent" }}
                                                            onClick={e => {
                                                                if (confirmpasswordInputType === 'text') {
                                                                    setConfirmPasswordInpuType('password')
                                                                } else {
                                                                    setConfirmPasswordInpuType('text')
                                                                }
                                                            }}>
                                                            {confirmpasswordInputType === 'password' ?
                                                                <HiEyeOff /> : <HiEye />}
                                                        </button> </InputGroup.Text>
                                                    {touched.confirmPassword && errors.confirmPassword ? (
                                                        <div className="invalid-feedback">{errors.confirmPassword}</div>
                                                    ) : null}
                                                </InputGroup>
                                            </Col>
                                        </Row>

                                        <Row>
                                            <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                                                <h6 style={{ color: 'red' }}><b>Note : </b> Allowed Special Characters are [ @$!%*?&^# ]<br /><br />
                                                    Password Length Must be  Min 8 and Max 15 Characters
                                                </h6>
                                            </Col>
                                        </Row>

                                        {/* <Col xs={12} sm={12} md={12} lg={4} xl={4} xxl={4}>
                                            <div className="d-grid gap-2 mt-2 border">
                                                <Button type='submit' >Submit</Button>
                                            </div>
                                        </Col> */}
                                        <Row className='mt-5'>
                                            <Col xs={12} sm={12} md={12} lg={4} xl={4} xxl={4}>
                                                <div className="d-grid">
                                                    <button type="submit" className="btn btn-success"
                                                    // disabled={isSubmitting}
                                                    >Submit</button>
                                                </div>
                                            </Col>
                                        </Row>


                                    </form>
                                </div>
                            );
                        }}
                    </Formik>
                </Col>
                <Col xs={12} sm={12} md={12} lg={3} xl={3} xxl={3}>
                    &nbsp;
                </Col>
            </Container>
            {/* <Footer /> */}
        </>
    )
}
export default ChangePassword;