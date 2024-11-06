import { Popconfirm } from 'antd';
import { Field, Formik } from 'formik';
import React, { useEffect, useState } from 'react';
import { Button, Col, Container, Modal, Row } from 'react-bootstrap';
import * as Yup from 'yup';
import { OnlyNumbers, isValidMobile, isValidName, showNotification } from '../../Services/CommonServices/commonFunctions';
import masterService from '../../Services/CommonServices/masterService';

function UpdateDeptOfficerDetailsModal(props) {
    const { showModal, setShowModal, getOfficerListMaster, currentUser } = props

    const [initialValues, setInitialValues] = useState({
        deptId: "",
        psName: "",
        psMobile: "",
    })

      useEffect(() => {
        setInitialValues({ psMobile: currentUser.psMobile , psName: currentUser.psName ? currentUser.psName : "" ,deptId : currentUser?.deptId})
      }, [currentUser])


    const handleFormSubmit = (values) => {
        let  deptId =  values?.deptId
        const formData = {
            psMobile: parseInt(values.psMobile),
            psName: values?.psName,
           
        }
        masterService.updateDeptOfficerDetails(formData, deptId)
            .then(res => {
                console.log(res?.data)
                if (res?.data?.status === 'success') {
                    showNotification("success", res.data.message)
                    getOfficerListMaster();
                }
                else {
                    showNotification("error", res.data.message)
                }
                setShowModal(false)
            })
        }

   
    return (
        <>
            <Modal size="l"
                aria-labelledby="contained-modal-title-vcenter"
                centered
                show={showModal}>
                <Modal.Header>
                    <Modal.Title>Update Officer Details</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <Container>
                        <Formik initialValues={initialValues}
                            enableReinitialize={true}
                            validationSchema={
                                Yup.object().shape({
                                    psMobile: Yup.string().nullable().required("Mobile is required").min(10, 'Mobile Number Must be exactly 10 digits').max(10, 'Mobile Number Must be exactly 10 digits'),
                                    psName: Yup.string().nullable().required("Officer Name is required").min(2, 'Please enter valid name').max(50, 'Please enter valid name'),
                                })}
                                onSubmit={(values, { resetForm }) => {
                                    handleFormSubmit(values);
                                  }}
                                >
                            {({ errors, handleSubmit, touched, values, setFieldValue, handleChange, setValues,submitForm }) => (
                                <form noValidate onSubmit={handleSubmit}
                                >

                                    <Row>
                                        {/* <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12} className='d-flex justify-content-start align-items-center' >
                                            <span className="text-danger fw-bold" style={{ fontSize: '12px' }}>*After updation new Password will be sent to Officer Mobile Number</span>
                                        </Col> */}
                                    </Row>
                                    <Row className='mt-4'>

                                        <Col xs={12} sm={12} md={12} lg={5} xl={5} xxl={5} className='d-flex justify-content-start align-items-center' >
                                            <label className='fw-bold' htmlFor='psName'>Officer Name :<span className='text-danger'>*</span></label>
                                        </Col>
                                        <Col xs={12} sm={12} md={12} lg={7} xl={7} xxl={7} className='d-flex justify-content-start align-items-center' >
                                            <Field
                                                type='text'
                                                name='psName'
                                                maxLength={50}
                                                value={values?.psName}
                                                className='form-control'

                                                onBlur={(e) => {
                                                    if (isValidName(e?.target?.value)) {
                                                        handleChange(e)
                                                    } else {
                                                        showNotification("error", "Enter valid Name")
                                                        setFieldValue("psName", "")
                                                    }
                                                }}
                                            />
                                            {touched.psName && errors.psName && <small 
                                            className='text-danger form-text'>{errors.psName}</small>}
                                  </Col>
                                    </Row>
                                    <Row 
                                    className='mt-4'>
                                        <Col xs={12} sm={12} md={12} lg={5} xl={5} 
                                        xxl={5} className='d-flex justify-content-start align-items-center' >
                                            <label className='fw-bold' htmlFor='psMobile'>Officer Mobile :
                                                <span className='text-danger'>*</span></label>
                                        </Col>
                                        <Col xs={12} sm={12} md={12} lg={7} xl={7} xxl={7} 
                                        className='d-flex justify-content-start align-items-center' >
                                            <Field   type='text'
                                              
                                                name='psMobile'
                                                maxLength={10}
                                                value={values?.psMobile}
                                                className='form-control'
                                                onChange={(e) => {
                                                    if (OnlyNumbers(e.target.value)) 
                                                        {
                                                        handleChange(e)
                                                    }
                                                }}
                                                onBlur={(e) => {
                                                    if (isValidMobile(e?.target?.value)) 
                                                        {
                                                        handleChange(e)
                                                    }
                                                     else
                                                      {
                                                        showNotification("error", "Enter valid Mobile Number")
                                                        setFieldValue("psMobile", "")
                                                    }
                                                }
                                            }
                                            />
                                            {touched.psMobile && errors.psMobile && 
                                            <small className='text-danger form-text'>{errors.psMobile}</small>}
                                        </Col>
                                    </Row>
                                    <Row className='mt-4'>

                                        <Col xs={12} sm={12} md={12} 
                                        lg={12} xl={12} xxl={12} 
                                        className='d-flex justify-content-end align-items-center mt-4' >

                                            <Popconfirm
                                                title={"Are you sure want to Update Department Officer Details?"

                                                }
                                                onConfirm={() => {
                                                    submitForm()
                                                }}
                                                okText="Yes"
                                                cancelText="No"
                                            >
                                                <Button 
                                                type='button' disabled={(false && true)}
                                                    style={{ backgroundColor: "#4DB848", 
                                                        borderColor: "#4DB848" }}
                                                >
                                                    Submit
                                                </Button> &nbsp;&nbsp;&nbsp;&nbsp;</Popconfirm>
                                            


                                            <Button variant='warning' onClick={() => 
                                                { setShowModal(false) }}>Close
                                                </Button>
                                        </Col>
                                    </Row>
                                </form> )}
                           
                        </Formik>


                    </Container>  </Modal.Body>
              
            </Modal>

        </>
    );
}


export default UpdateDeptOfficerDetailsModal;