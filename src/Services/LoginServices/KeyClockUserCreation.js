import { Field, Formik, ErrorMessage } from 'formik';
import React, { useEffect, useState } from 'react'
import { Row, Col, Card, Button, Container, Form, Table, FormSelect, Modal, InputGroup } from "react-bootstrap";
import * as Yup from 'yup';
import masterService from '../../Services/CommonServices/masterService';
import Sweetalert, { OnlyNumbers, showNotification } from '../../Services/CommonServices/commonFunctions';
import { Label } from 'glamorous';
import FormHeader from '../../Components/Header/FormHeader';
import StickyRowTopStrip from '../../Components/utils/StickyRowTopStrip';


const KeyClockUserCreation = (props) => {
    let yesOrNoArray = [{ label: "YES", value: true }, { label: "NO", value: false }]
    const [userIdData, setUserId] = useState([])

    const onClickCreateLogin = (values, setFieldValue) => {
        let formData = {}
        formData["userName"] = values?.userId
        if (values?.userId != "") {
            masterService.keyClockCreateUser(formData).then(res => {
                if (res?.data === 'success') {
                    showNotification('success', "User Created Successfully")
                    setFieldValue("userId", "")
                }
                else {
                    showNotification("error", "User failed to Create")
                    setFieldValue("userId", "")
                }
            })
        }
        else {
            showNotification('warning', "Please Enter User Id")
        }

    }
    const onClickResetPassword = (values, setFieldValue) => {
        let userName = values?.userId
        if (values?.userId != "") {
            masterService.keyClockResetPassword(userName).then(res => {
                console.log("res?.data[0]", res)
                if (res?.data?.status === 'success') {
                    showNotification('success', res?.data?.message)
                    setFieldValue("userId", "")
                }
                else {
                    showNotification("error", res?.data?.message)
                    setFieldValue("userId", "")
                }
            })
        }
        else {
            showNotification('warning', "Please Enter User Id")
        }
    }


    return (
        <>
            <FormHeader formHeading=""></FormHeader>
      
            <Container fluid className='outer-page-content-container-big-large-withoutstyle'>
                    <Row className='mb-4'>
                        <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12} className="page-titlespacing mb-0 ">
                            <div className="inner-herbpage-service-title-menu m-0">
                                <h1 className=''>KeyCloak Services</h1>
                            </div>
                        </Col>
                    </Row>
                </Container>
            <Container className="outer-page-content-container-big-large ">
                <StickyRowTopStrip />
                <Formik initialValues={{
                    userId: ''
                }}
                    enableReinitialize={true}
                    validationSchema={Yup.object().shape({
                        // userId: Yup.string().required('Required').matches(/^\d+$/, "Only numbers are allowed"),
                    })}

                    onSubmit={(values, { resetForm }) => {
                    }}
                >
                    {({ errors, handleSubmit, touched, values, setFieldValue, handleChange, setValues }) => (

                        <form name="singleAdding" noValidate onSubmit={handleSubmit} >

                            <Row className='mt-3'>
                                <h5 className=' mt-lg-2' style={{ color: '#4DB848' }}>1. Single User Adding :</h5>
                                <Col xs={12} sm={12} md={12} lg={3} xl={3} xxl={3} className='mt-3'>

                                    <Label> <b>User Id:</b><span className="text-danger">*</span></Label>
                                    <Field type="text" placeholder="Enter User Id" name="userId" value={values?.userId}

                                        onChange={(e) => {
                                            // if (OnlyNumbers(e.target.value)) {
                                            handleChange(e)
                                            setFieldValue("userId", e.target.value)
                                            setUserId(e.target.value)
                                            // }
                                        }}

                                        className={(touched.userId && errors.userId) ? 'form-control is-invalid' : 'form-control'} />
                                    {touched.userId && errors.userId ? (
                                        <div className="invalid-feedback">{errors.userId}</div>
                                    ) : null}

                                </Col>
                                <Col xs={12} sm={12} md={2} lg={2} xl={2} xxl={2}>
                                    <Button name="singleAdding" className='sub-dis-button' style={{ marginTop: '22px' }} onClick={(e) => {
                                        onClickCreateLogin(values, setFieldValue)
                                    }}>Create Login</Button>&nbsp;
                                    <Button name="singleAdding" variant='warning' style={{ marginTop: '22px' }} onClick={(e) => {
                                        onClickResetPassword(values, setFieldValue)
                                    }}>Reset Password</Button>&nbsp;

                                </Col>
                            </Row>

                        </form>
                    )}
                </Formik>
            </Container >

        </>
    )

}
export default KeyClockUserCreation;