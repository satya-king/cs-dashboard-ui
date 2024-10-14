import { Field, Formik } from 'formik';
import React, { useEffect, useState } from 'react';
import { Button, Col, Container, Form, Modal, Row, Table } from "react-bootstrap";
import { BiPlusCircle } from 'react-icons/bi';
import * as Yup from 'yup';
import FormHeader from '../../Components/Header/FormHeader';
import StickyRowTopStrip from '../../Components/utils/StickyRowTopStrip';
import { OnlyNumbers, REMOVE_ICON, showNotification } from '../CommonServices/commonFunctions';
import ConfirmationModal from '../CommonServices/ConfirmationDialog';
import masterService from '../CommonServices/masterService';
import REGTable from '../Tables/RegularTable';

const UserRoleMapping = (props) => {
    const [roleMasterList, setRoleMasterList] = useState([])
    const [loginUserIdList, setLoginUserIdList] = useState([])
    const [data, setData] = useState([])
    const [row, setRow] = useState([])
    const [show, setShow] = useState(false);
    const [showModal, setShowModal] = useState(false)
    const [cancelIndex, setCancelIndex] = useState('')
    const [Code, setCode] = useState('')
    const [roleIdData, setRoleId] = useState('')
    const [roleNameData, setRoleName] = useState('')
    const [initialValues, setInitialValues] = useState({
        roleId: '',
        loginUserId: '',
    })

    const columns = [
        {
            id: "S.No",
            Header: () => <div style={{ textAlign: "left" }}>S.No</div>,
            Footer: "",
            accessor: (originalRow, index) => index + 1,
            Cell: ({ cell: { value } }) => (
                <div style={{ textAlign: "left" }}>{value}</div>
            ),
        },
        // {
        //     id: "Role Id",
        //     Header: () => <div style={{ textAlign: "left" }}>Role Id </div>,

        //     Footer: "",
        //     accessor: (originalRow, index) => originalRow?.roleId,
        //     Cell: ({ cell: { value } }) => (
        //         <div style={{ textAlign: "left" }}>{value}</div>
        //     ),
        // },
        {
            id: "Login user ",
            Header: () => <div style={{ textAlign: "left" }}>Login User</div>,
            Footer: "",
            accessor: (originalRow, index) => originalRow?.loginUserId,
            Cell: ({ cell: { value } }) => (
                <div style={{ textAlign: "left", }}>{value}</div>
            ),
        },
        {
            id: "Action",
            Header: () => <div style={{ textAlign: "left" }}>Action</div>,
            accessor: (originalRow, index) => (
                <div style={{ textAlign: "left" }}>
                    <REMOVE_ICON size="20" className="text-danger" onClick={() => {
                        setCode(originalRow?.mapId)
                        setRow(originalRow)
                        setCancelIndex(index)
                        setShow(true)
                    }} />
                </div>
            ),
            button: true,
        },
    ];

    const [initialValuesUserEnable, setInitialValuesServiceEnable] = useState({
        roleId: '',
    })

    useEffect(() => {
        getRoleMasterList()

    }, [])


    const getRoleMasterList = () => {
        masterService.getRoleMaster().then(res => {
            setRoleMasterList(res?.data)
        })
    }
    const getLoginUserMaster = (roleId) => {
        masterService.getLoginUserMasterNotMapped(roleId).then(res => {
            setLoginUserIdList(res?.data)
        })
    }
 

    const onClickGet = (roleId) => {
        let orgId = localStorage?.getItem("orgId")
        let orgType = localStorage?.getItem("orgType")
        masterService.getUserRoleMappingData(roleId, orgId, orgType).then(res => {
            setData(res?.data)
        })
    }

    const onClickAdd = (values) => {
        setInitialValues({
            ...initialValues, loginUserId: '', mapId: '', roleId: roleIdData,
        })
        setShowModal(true)
    }

    const saveUserRoleMap = (values) => {
        let userData = { ...values }
        userData["cfmsId"] = localStorage?.getItem("userName")
        userData["createdloginUserId"] = localStorage?.getItem("loginUserId")
        masterService.saveUserRoleMapping(userData).then(res => {
            if (res?.data?.status === 'success') {
                onClickGet(values?.roleId)
                getLoginUserMaster(values?.roleId)
                showNotification('success', res?.data?.message)
                setShowModal(false)
            }
            else if (res?.data?.status === 'error') {
                showNotification("error", res?.data?.message)
            }
        })
    }

    const onClickRemove = (row) => {
        let array = [...data];
        masterService.deleteUserRoleMapping(Code).then(res => {
            if (res?.data?.status === 'success') {
                showNotification("success", res.data.message)
                array.splice(cancelIndex, 1);
                setData(array)
                setShow(false)
                onClickGet(roleIdData)
                getLoginUserMaster(roleIdData)
            }
            else {
                showNotification("error", res.data.message)
            }
        })
    }

    return (
        <>
            <div>
                <FormHeader formHeading=""></FormHeader>
                <Container className='outer-page-content-container-big-large-withoutstyle'>
                    <Row className='mb-4'>
                        <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12} className="page-titlespacing mb-0 ">
                            <div className="inner-herbpage-service-title-menu m-0">
                                <h1 className=''>User Role Mapping</h1>
                            </div>
                        </Col>
                    </Row>
                </Container>
                <Container className='outer-page-content-container-big-large'>
                    <StickyRowTopStrip />

                    <Row className=" m-2 mb-2">
                        <Col xs={12} sm={12} md={6} lg={6} xl={6} xxl={6}>
                            <p style={{ color: 'red' }}><b>Note :</b> Mapping the Role to User</p>
                        </Col>
                        <Col xs={12} sm={12} md={6} lg={6} xl={6} xxl={6} style={{ textAlign: 'right' }} >
                            <Button size='sm' variant="primary" onClick={() => {
                                if (roleIdData != '') {
                                    onClickAdd()
                                }
                                else {
                                    showNotification("error", 'Please Select Role ')
                                }
                            }}> <BiPlusCircle />Add </Button>&nbsp;
                        </Col>
                    </Row>
                    <Formik initialValues={initialValuesUserEnable}
                        enableReinitialize={true}
                        validationSchema={Yup.object().shape({
                            roleId: Yup.number().nullable().required('Required'),

                        })}
                        onSubmit={(values, { resetForm }) => {
                        }}
                    >
                        {({ errors, handleSubmit, touched, values, setFieldValue, handleChange, setValues, handleBlur }) => (

                            <form noValidate onSubmit={handleSubmit}
                            >
                                <Row className='m-2'>
                                    <Col xs={6} sm={6} md={6} lg={1} xl={1} xxl={1} >
                                        <label className='field-label1 mb-2' htmlFor='roleId'>Role :<span className="text-danger">*</span></label>
                                    </Col>
                                    <Col xs={12} sm={12} md={3} lg={3} xl={3} xxl={3}>

                                        <Field name="roleId">
                                            {({ field, form }) => (
                                                <Form.Select
                                                    {...field}
                                                    onChange={(e) => {
                                                        const { name, value } = e.target
                                                        setShow(false)
                                                        handleChange(e)
                                                        onClickGet(e.target.value)
                                                        setRoleId(e.target.value)
                                                        let filterData = roleMasterList?.filter(item => item?.roleId == e.target.value)
                                                        setFieldValue("roleName", filterData[0]?.roleName)
                                                        setRoleName(filterData[0]?.roleName)
                                                        getLoginUserMaster(e.target.value)
                                                    }}

                                                >
                                                    <option value="">Select</option>
                                                    {roleMasterList?.map((option, i) => (
                                                        <option key={i} value={option?.roleId}>{option?.roleName}</option>
                                                    ))}
                                                </Form.Select>
                                            )}
                                        </Field>
                                        {touched.roleId && errors.roleId && <small className="text-danger form-text">{errors.roleId}</small>}
                                    </Col>

                                </Row>


                                <Row className='m-3'>
                                    <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                                        <REGTable
                                            columns={columns}
                                            data={data}
                                            pagination={true}
                                            paginationPerPage="10"
                                            persistTableHead={true}
                                        />
                                    </Col>

                                </Row>
                            </form>
                        )}
                    </Formik>
                </Container>

                <ConfirmationModal show={show} message="Are you sure want to proceed?" cancel={() => setShow(false)}
                    confirm={() => {
                        onClickRemove(row)
                    }}
                />
                <Modal size="xl" aria-labelledby="contained-modal-title-vcenter" centered show={showModal}>
                    <Modal.Header><Modal.Title>Add Role to User</Modal.Title></Modal.Header>
                    <Modal.Body>
                        <Container>
                            <Formik initialValues={initialValues}
                                enableReinitialize={true}
                                validationSchema={Yup.object().shape({
                                    loginUserId: Yup.string().nullable().required('Required'),
                                })}

                                onSubmit={(values, { resetForm }) => {
                                    saveUserRoleMap(values)
                                }}
                            >
                                {({ errors, handleSubmit, touched, values, setFieldValue, handleChange, setValues, handleBlur }) => (
                                    <form noValidate onSubmit={handleSubmit} >
                                        <Row className='m-3'>
                                            <Col xs={12} sm={12} md={4} lg={4} xl={4} xxl={4}>
                                                <label htmlFor='roleId'>Role :<span className="text-danger">*</span></label>
                                                <Field type="hidden" name="roleId" className="form-control" value={values?.roleId}></Field>
                                                <input type="text" className="form-control" value={roleNameData} disabled />
                                                {touched.roleId && errors.roleId && <small className="text-danger form-text">{errors.roleId}</small>}
                                            </Col>
                                            <Col xs={12} sm={12} md={4} lg={4} xl={4} xxl={4}>
                                                <label htmlFor="loginUserId">Login User : <span className="text-danger">*</span></label>
                                                <Field name="loginUserId">
                                                    {({ field, form }) => (
                                                        <Form.Select
                                                            {...field}
                                                            onChange={(e) => {
                                                                handleChange(e)
                                                            }}
                                                        >
                                                            <option value="">Select</option>
                                                            {loginUserIdList?.map((option, i) => (
                                                                <option key={i} value={option?.loginUserId}>{option?.loginUserName}</option>
                                                            ))}
                                                        </Form.Select>
                                                    )}
                                                </Field>

                                                {touched.loginUserId && errors.loginUserId && <small className="text-danger form-text">{errors.loginUserId}</small>}
                                            </Col>

                                        </Row>


                                        <Row className='m-3'>
                                            <Col xs={12} sm={12} md={9} lg={9} xl={9} xxl={9}></Col>
                                            <Col xs={12} sm={12} md={1} lg={1} xl={1} xxl={1}>
                                                <Button variant="warning" onClick={() => {
                                                    setShowModal(false)

                                                }
                                                } style={{ marginTop: '22px' }}>Cancel</Button>
                                            </Col>

                                            <Col xs={12} sm={12} md={1} lg={1} xl={1} xxl={1}>
                                                <Button type="submit" variant="primary" style={{ marginTop: '22px' }}>Save </Button>

                                            </Col>

                                        </Row>
                                    </form>
                                )}
                            </Formik>
                        </Container>
                    </Modal.Body>
                </Modal>
            </div>
        </>
    )
}
export default UserRoleMapping;