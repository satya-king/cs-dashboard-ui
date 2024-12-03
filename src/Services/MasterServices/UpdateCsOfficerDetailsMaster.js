import { Tooltip } from 'antd';
import React, { useEffect, useState } from 'react';
import { Button, Col, Container, Modal, Row } from 'react-bootstrap';
import FormHeader from '../../Components/Header/FormHeader';
import StickyRowTopStrip from '../../Components/utils/StickyRowTopStrip';
import { EDIT_ICON,OnlyNumbers,isValidMobile,showNotification,isValidName } from '../../Services/CommonServices/commonFunctions';
import masterService from '../../Services/CommonServices/masterService';
import REGTable from '../Tables/RegularTable';
import UpdateDeptOfficerDetailsModal from './UpdateDeptOfficerDetailsModal';
import { Formik ,Field} from 'formik';
import * as Yup from 'yup';
import { Popconfirm } from 'antd';


function UpdateCsOfficerDetailsMaster() {

    const [showModal, setShowModal] = useState(false);
    const [currentUser, setCurrentUser] = useState({});
    const [csOfficerListData, setCsOfficerListData] = useState([]);
    const [roleData, setRoleIdData] = useState("")
    const [roleMasterList, setRoleMasterList] = useState([])

    const [initialValues, setInitialValues] = useState({
        userSerialNo: "",
        officerName: "",
        mobile: "",
    })

    const columns = [
        {
            Header: "Sl. No",
            width:'7%',
            Footer: '',
            accessor: (originalRow, index) => index + 1,
            Cell: ({ cell: { value } }) => (< div style={{ textAlign: "center" }}>{value}</div>)
        },

        {
            Header: "Login User",
            Footer: '',
            accessor: (originalRow, index) => originalRow?.loginUserId,
            Cell: ({ cell: { value } }) => (< div style={{ textAlign: "left", textTransform: "lowercase" }}>{value}</div>)
        },

        {
            Header: "Officer Name",
            Footer: '',
            accessor: (originalRow, index) => originalRow?.officerName,
            Cell: ({ cell: { value } }) => (< div style={{ textAlign: "left" }}>{value || '-'}</div>)
        },

        {
            Header: "Officer Mobile",
            Footer: '',
            accessor: (originalRow, index) => originalRow?.mobile,
            Cell: ({ cell: { value } }) => (
            < div style={{ textAlign: "center" }}>
                {value || '-'}</div>
                )
        },
        {
            Header: "Actions",
            Footer: '',
            accessor: (originalRow, index) => originalRow,
            Cell: ({ cell: { value } }) => (
                < div style={{ textAlign: "center"

                 }}>
                    <Tooltip title={`Update`}>
                        <Button size="sm" onClick={e => {
                            setShowModal(true);
                            setInitialValues({ officerName: 
                                value?.officerName || "", mobile: value?.mobile  || 
                                "",userSerialNo : value?.userSerialNo})
                        }}
                            style={{ backgroundColor: "#4DB848", borderColor: "#4DB848" }
                        }
                        >

                            <EDIT_ICON />
                        </Button> </Tooltip>
                   
                    &nbsp;&nbsp;&nbsp;
                </div>
            )
        },  ]
  

    const getRoleMasterList = () => {
        masterService.getRolesforUpdateCsOfficerUpdateDetails().then(res =>
             {
            setRoleMasterList(res?.data)
        }) }
   

    const getCsListMaster = (roleId) => {
        masterService.getCsOfficerDetailsList(roleId).then(res => {
            setCsOfficerListData(res?.data);
        })
    }


    useEffect(() => {
        getRoleMasterList()
    }, [])


    const handleFormSubmit = (values) => {
        let  userSerialNo =  values?.userSerialNo
        const formData = {
            mobile: parseInt(values.mobile),
            officerName: values?.officerName,
           
        }
     
            masterService.updateCsOfficerDetails(formData, userSerialNo)
            .then(res => {
                console.log(res?.data)
                if (res?.data?.status === 'success') {
                    getCsListMaster(roleData);
                    showNotification("success", res.data.message)

                }
                else {
                    showNotification("error", res.data.message)
                }
                setShowModal(false)
            })
      

        }
       
   

    return (
        <>
            <div>
                <FormHeader formHeading=""></FormHeader>
            
                <Container fluid className='outer-page-content-container-big-large-withoutstyle'>
                    <Row className='mb-4'>
                        <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12} className="page-titlespacing mb-0 ">
                            <div className="inner-herbpage-service-title-menu m-0">
                                <h1 className=''>Update Officer Details</h1>
                            </div>
                        </Col>
                    </Row>
                </Container>

                <Container className='outer-page-content-container-big-large'>
                    <StickyRowTopStrip />
                    <Row className='m-1 mb-3 mt-4' >
                        <Col xs={12} sm={12} md={12} lg={8} xl={8} xxl={8} className='d-flex justify-content-start' >
                            <label>Role:</label>
                            <div className='mx-2'>
                                <select className={"form-control"} value={roleData}
                                    onChange={
                                        (e) => {
                                            setRoleIdData(e?.target?.value)
                                            getCsListMaster(e.target.value)
                                        }
                                    }>

                                    <option value="">Select</option>
                                    {roleMasterList?.map((option, i) => (
                                        <option key={i} value={option?.roleId}>{option?.roleName}</option>
                                    ))}
                                </select>
                            </div>
                        </Col>


                    </Row>
                    <REGTable
                        columns={columns}
                        data={csOfficerListData}
                        pagination={true}
                        paginationPerPage="10"
                        persistTableHead={true}
                    />
                </Container>
            </div>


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
                                    mobile: Yup.string().nullable().required("  Mobile is required").min(10, 'Mobile Number Must be exactly 10 digits').max(10, 'Mobile Number Must be exactly 10 digits'),
                                    officerName: Yup.string().nullable().required("Officer Name is required").min(2, 'Please enter valid name').max(50, 'Please enter valid name'),
                                })}
                            onSubmit={(values, { resetForm }) => {
                                handleFormSubmit(values);
                            }}
                        >
                            {({ errors, handleSubmit, touched, values, setFieldValue, handleChange, setValues, submitForm }) => (
                                <form noValidate onSubmit={handleSubmit}
                                >

                                 
                                    <Row className='mt-4'>

                                        <Col xs={12} sm={12} md={12} lg={5} xl={5} xxl={5} className='d-flex justify-content-start align-items-center' >
                                            <label className='fw-bold' htmlFor='officerName'>Officer Name :<span className='text-danger'>*</span></label>
                                        </Col>
                                        <Col xs={12} sm={12} md={12} lg={7} xl={7} xxl={7} className='d-flex justify-content-start align-items-center' >
                                            <Field
                                                type='text'
                                                name='officerName'
                                                maxLength={50}
                                                value={values?.officerName}
                                                className='form-control'

                                                onBlur={(e) => {
                                                    if (isValidName(e?.target?.value)) {
                                                        handleChange(e)
                                                    } else {
                                                        showNotification("error", "Enter valid Name")
                                                        setFieldValue("officerName", "")
                                                    }
                                                }}
                                            />
                                            {touched.officerName && errors.officerName && <small className='text-danger form-text'>{errors.officerName}</small>}
                                        </Col>
                                    </Row>
                                    <Row className='mt-4'>
                                        <Col xs={12} sm={12} md={12} lg={5} xl={5} xxl={5} className='d-flex justify-content-start align-items-center' >
                                            <label className='fw-bold' htmlFor='mobile'>Officer Mobile :<span className='text-danger'>*</span></label>
                                        </Col>
                                        <Col xs={12} sm={12} md={12} lg={7} xl={7} xxl={7} className='d-flex justify-content-start align-items-center' >
                                            <Field
                                                type='text'
                                                name='mobile'
                                                maxLength={10}
                                                value={values?.mobile}
                                                className='form-control'
                                                onChange={(e) => {
                                                    if (OnlyNumbers(e.target.value)) {
                                                        handleChange(e)
                                                    }
                                                }}
                                                onBlur={(e) => {
                                                    if (isValidMobile(e?.target?.value)) {
                                                        handleChange(e)
                                                    } else {
                                                        showNotification("error", "Enter valid Mobile Number")
                                                        setFieldValue("mobile", "")
                                                    }
                                                }}
                                            />
                                            {touched.mobile && errors.mobile && <small className='text-danger form-text'>{errors.mobile}</small>}
                                        </Col>
                                    </Row>
                                    <Row className='mt-4'>

                                        <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12} className='d-flex justify-content-end align-items-center mt-4' >

                                            <Popconfirm
                                                title={"Are you sure want to Update CS Officer Details?"}
                                                onConfirm={() => {
                                                    submitForm()
                                                }}
                                                okText="Yes"
                                                cancelText="No"
                                            >
                                                <Button type='button' disabled={(false && true)}
                                                    style={{ backgroundColor: "#4DB848", borderColor: "#4DB848" }}
                                                >
                                                    Submit
                                                </Button> &nbsp;&nbsp;&nbsp;&nbsp;
                                            </Popconfirm>


                                            <Button variant='warning' onClick={() => { setShowModal(false) }}>Close</Button>
                                        </Col>
                                    </Row>
                                </form>
                            )}
                        </Formik>


                    </Container>
                </Modal.Body>
            </Modal>

        </>
    );
}


export default UpdateCsOfficerDetailsMaster;