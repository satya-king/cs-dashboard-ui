import { Field, Formik } from 'formik';
import React, { useEffect, useState } from 'react';
import { Button, Col, Container, Form, Modal, Row } from 'react-bootstrap';
import { BiPlusCircle } from 'react-icons/bi';
import * as Yup from 'yup';
import masterService from '../CommonServices/masterService';
import StickyRowTopStrip from '../../Components/utils/StickyRowTopStrip';
import { DELETE_ICON, DeleteConfirmationPopupWithIcon, EDIT_ICON, OnlyNumbers, isValidNameWithSpecialCharacters, isValidNumberWithZero, showNotification } from '../CommonServices/commonFunctions';
import FormHeader from '../../Components/Header/FormHeader';
import REGTable from '../Tables/RegularTable';

const ServiceMaster = (props) => {
    const [serviceMasterData, setServiceMasterData] = useState([]);
    const [showModal, setshowModal] = useState(false);
    const [maxId, setMaxId] = useState('');
    const [ParentIdData, setParentIdData] = useState([])

    const [initialValues, setInitialValues] = useState({
        isEdit: false,
        serviceId: maxId,
        parentId: '',
        serviceName: '',
        serviceUrl: '',
        serviceType: '',
        isActive: '',
        displayOrder: maxId,

    })

    const getParentNameById = (id) => {
        return serviceMasterData?.filter(x =>  x?.serviceId == id)[0]?.serviceName 
    }

    const columns = [
        {
            id: "S.No",
            width:'6%',
            Header: () => <div style={{ textAlign: "center" }}>S.No</div>,
            Footer: '',
            accessor: (originalRow, index) => index + 1,
            Cell: ({ cell: { value } }) => (< div style={{ textAlign: "center" }}>{value}</div>)
        },
        {
            id: "Service Id",
            width:'7%',
            Header: () => <div style={{ textAlign: "center" }}>Service Id</div>,
            Footer: '',
            accessor: (originalRow, index) => originalRow?.serviceId,
            Cell: ({ cell: { value } }) => (< div style={{ textAlign: "center" }}>{value}</div>)
        },
        {
            id: "Parent Id",
            Header: () => <div style={{ textAlign: "left" }}>Parent Id</div>,
            Footer: '',
            accessor: (originalRow, index) => originalRow?.parentId,
            Cell: ({ cell: { value } }) => (< div style={{ textAlign: "left" }}>{getParentNameById(value)}</div>)
        },

        {
            id: "Service Name",
            Header: () => <div style={{ textAlign: "left" }}>Service Name</div>,
            width:'15%',
            Footer: '',
            accessor: (originalRow, index) => originalRow?.serviceName,
            Cell: ({ cell: { value } }) => (< div style={{ textAlign: "left" }}>{value}</div>)
        },

        {
            id: "Service URL",
            Header: () => <div style={{ textAlign: "left" }}>Service URL</div>,
            width:'15%',
            Footer: '',
            accessor: (originalRow) => originalRow?.serviceUrl,
            Cell: ({ cell: { value } }) => (< div style={{ textAlign: "left" }} >{value}</div>),
        },
        {
            id: "Service Type",
            Header: () => <div style={{ textAlign: "center" }}>Service Type</div>,
            width:'10%',
            Footer: '',
            accessor: (originalRow, index) => originalRow?.serviceType  == "R" ? "Root" : originalRow?.serviceType  == "M" ? "Menu" : "Tile",
            Cell: ({ cell: { value } }) => (< div style={{ textAlign: "center" }}>{value}</div>)
        },
        {
            id: "Is Active",
            Header: () => <div style={{ textAlign: "center" }}>Is Active</div>,
            width:'8%',
            Footer: '',
            accessor: (originalRow, index) => originalRow?.isActive == true ? 'true' : 'false',
            Cell: ({ cell: { value } }) => (< div style={{ textAlign: "center", minWidth: '100px' }}>{value}</div>)
        },
        {
            id: "Display Order",
            width:'9%',
            Header: () => <div style={{ textAlign: "center" }}>Display Order</div>,
            Footer: '',
            accessor: (originalRow, index) => originalRow?.displayOrder,
            Cell: ({ cell: { value } }) => (< div style={{ textAlign: "center" }}>{value}</div>)
        },
        {
            id: 'Action',
            Header: () => (<div style={{ textAlign: "center" }}>Action</div>),
            accessor: (originalRow, index) =>
                <div style={{ textAlign: "center" }}>
                    {originalRow.serviceType == "R" ? "" : <>
                        <EDIT_ICON size="20" className="text-primary" onClick={() => { onEditClick(originalRow) }} />
                        <DeleteConfirmationPopupWithIcon component={<><DELETE_ICON size="20" className="text-danger" /></>} confirm={() => {
                            onClickDeleteData(originalRow?.serviceId)
                      

                        }} />
                    </>
                    }
                </div>,
            button: true,
        }
    ]

    const getserviceMst = () => {
        masterService.getserviceMaster().then(res => {
            setServiceMasterData(res?.data)
        })
    }
    const getServiceMaxId = () => {
        masterService.getServiceMaxId().then(res => {
            setMaxId(prev => res?.data)
        })
    }
    const getParentIdList = () => {
        masterService.getParentOptions().then(res => {
            setParentIdData(res?.data)
        })
    }
    useEffect(() => {
        getserviceMst();
        getServiceMaxId();
        getParentIdList();
    }, [])

    const OnClickSave = (values) => {
        let formData = {};
        formData['serviceId'] = values?.serviceId
        formData['parentId'] = values?.parentId
        formData['displayOrder'] = values?.displayOrder
        formData['serviceName'] = values?.serviceName
        formData['serviceType'] = values?.serviceType
        formData['serviceUrl'] = values?.serviceUrl
        formData['isActive'] = values?.isActive === "true" ? true : false

        if (values?.isEdit) {
            console.log("values---------",values?.serviceId)
            masterService.UpdateServiceMaster(values?.serviceId, formData).then(res => {
                if (res?.data?.status === 'success') {
                    showNotification('success', res?.data?.message)
                    getserviceMst();
                    setshowModal(false)
                }
                else if (res?.data?.status === 'error') {
                    showNotification("error", res?.data?.message)
                }
            })
        }
        else {
            masterService.SaveServiceMaster(formData).then(res => {
                if (res?.data?.status === 'success') {
                    showNotification('success', res?.data?.message)
                    getserviceMst();
                    getServiceMaxId();
                    setshowModal(false)
                }
                else if (res?.data?.status === 'error') {
                    showNotification("error", res?.data?.message)
                }
            })
        }

    }

    const onClickAdd = () => {
        getServiceMaxId();
        setInitialValues({
            ...initialValues,
            serviceId: maxId,
            parentId: '',
            serviceName: '',
            serviceUrl: '',
            serviceType: '',
            isActive: '',
            displayOrder: maxId,
            isEdit: false,

        })
        setshowModal(true);
    }

    const onEditClick = (originalRow) => {
        setInitialValues({
            ...initialValues,
            serviceId: originalRow?.serviceId,
            parentId: originalRow?.parentId,
            displayOrder: originalRow?.displayOrder,
            serviceName: originalRow?.serviceName,
            serviceType: originalRow?.serviceType,
            isActive: originalRow?.isActive == true ? "true" : "false",
            serviceUrl: originalRow?.serviceUrl,
            isEdit: true,

        })
        setshowModal(true)
    }

    const onClickDeleteData = (serviceId) => {
        masterService.DeleteServiceMaster(serviceId).then(res => {
            if (res?.data?.status === 'success') {
                showNotification("success", res.data.message)
                getserviceMst();
            }
            else {
                showNotification("error", res.data.message)
            }
        })
    }
    const isValidServiceUrl = (value) => {
        if (value != "") {
            var pattern = /^[a-zA-Z]+$/
            return pattern.test(value);
        } else {
            return true;
        }
    }
    return (
        <>
            <div>
                <FormHeader formHeading=""></FormHeader>
                <Container fluid className='outer-page-content-container-big-large-withoutstyle'>
                    <Row className='mb-4'>
                        <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12} className="page-titlespacing mb-0 ">
                            <div className="inner-herbpage-service-title-menu m-0">
                                <h1 className=''>Service Master</h1>
                            </div>
                        </Col>
                    </Row>
                </Container>
                <Container className="outer-page-content-container-big-large">
                    <StickyRowTopStrip />
                    <Row className="m-2 mb-2">
                        <Col xs={12} sm={12} md={6} lg={6} xl={6} xxl={6}>
                            <p style={{ color: 'red' }}><b>Note :</b> Adding new services</p>
                        </Col>
                        <Col xs={12} sm={12} md={4} lg={6} xl={6} xxl={6} style={{ textAlign: 'right' }} >
                            <Button size='sm' variant="primary" onClick={() => {
                                onClickAdd()
                            }}> <BiPlusCircle />Add </Button>&nbsp;
                        </Col>
                    </Row>
                    <Row className="mt-2">
                        <Col xs={12} sm={12} md={9} lg={9} xl={9} xxl={9}></Col>
                        <div >
                            <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                                <REGTable
                                    columns={columns}
                                    data={serviceMasterData}
                                    persistTableHead={true}
                                    enableStickyHeader={true}
                                />
                            </Col>
                        </div>
                    </Row>
                    <Modal size="xl"
                        aria-labelledby="contained-modal-title-vcenter"
                        centered
                        show={showModal}>
                        <Modal.Header>
                            <Modal.Title>{initialValues?.isEdit ? "Edit Service" : "Add Service"} </Modal.Title>
                        </Modal.Header>
                        <Modal.Body>
                            <Container>
                                <Formik initialValues={initialValues}
                                    enableReinitialize={true}
                                    validationSchema={
                                        Yup.object().shape({
                                            serviceId: Yup.number().nullable().required("Required"),
                                            parentId: Yup.number().nullable().required("Required"),
                                            serviceName: Yup.string().nullable().required("Required"),
                                            serviceUrl: Yup.string().nullable().required('Required'),
                                            serviceType: Yup.string().nullable().required("Required"),
                                            isActive: Yup.string().nullable().required("Required"),
                                            displayOrder: Yup.string().nullable().required("Required"),
                                        })}

                                    onSubmit={(values, { resetForm }) => {

                                        OnClickSave(values);
                                    }}
                                >
                                    {({ errors, handleSubmit, touched, values, setFieldValue, handleChange, setValues }) => (
                                        <form noValidate onSubmit={handleSubmit}
                                        >
                                            <Row className='m-3'>
                                                <Col xs={12} sm={12} md={4} lg={4} xl={4} xxl={4}>
                                                    <label htmlFor='serviceId'>Service Id:<span className="text-danger">*</span></label>
                                                    <Field
                                                        type="text"
                                                        name="serviceId"
                                                        value={values?.serviceId}
                                                        className="form-control"
                                                        maxLength={10}
                                                        disabled
                                                        onChange={(e) => {
                                                            if (isValidNumberWithZero(e.target.value)) {
                                                                handleChange(e)
                                                            }
                                                        }}

                                                    />
                                                    {touched.serviceId && errors.serviceId && <small className="text-danger form-text">{errors.serviceId}</small>}

                                                </Col>
                                                <Col xs={12} sm={12} md={4} lg={4} xl={4} xxl={4}>
                                                    <label htmlFor="parentId">Parent  Id:
                                                        <span className="text-danger">*</span>
                                                    </label>
                                                    <Field name="parentId">
                                                        {({ field, form }) => (
                                                            <Form.Select
                                                                {...field}
                                                                onChange={(e) => {
                                                                    const { name, value } = e.target
                                                                    setFieldValue("parentId", e.target.value)
                                                                    handleChange(e)
                                                                }}
                                                            >
                                                                <option value="">Select</option>
                                                                {ParentIdData?.map((option, i) => (
                                                                    <option key={i} value={option?.parentId}>{option?.parentName}</option>
                                                                ))}
                                                            </Form.Select>
                                                        )}
                                                    </Field>
                                                    {touched.parentId && errors.parentId && <small className="text-danger form-text">{errors.parentId}</small>}

                                                </Col>
                                                <Col xs={12} sm={12} md={4} lg={4} xl={4} xxl={4}>
                                                    <label htmlFor='serviceName'>Service Name:<span className="text-danger">*</span></label>
                                                    <Field
                                                        type="text"
                                                        name="serviceName"
                                                        value={values?.serviceName}
                                                        className="form-control"
                                                        //maxLength={10}
                                                        onChange={(e) => {
                                                            if (isValidNameWithSpecialCharacters(e.target.value)) {
                                                                handleChange(e)
                                                            }
                                                        }}
                                                    />
                                                    {touched.serviceName && errors.serviceName && <small className="text-danger form-text">{errors.serviceName}</small>}
                                                </Col>
                                            </Row>
                                            <Row className='m-3'>
                                                <Col xs={12} sm={12} md={12} lg={4} xl={4} xxl={4} className='justify content- items-center'>
                                                    <label htmlFor='serviceType'>Service Type:<span className="text-danger">*</span></label>
                                                    <Field name="serviceType" className="form-control" value={values?.serviceType}>
                                                        {({ field, form }) => (
                                                            <Form.Select {...field} name="serviceType" className='form-control'
                                                                onChange={(e) => {
                                                                    if (e.target.value == 'M') {
                                                                        setFieldValue("serviceUrl", "#")
                                                                        setFieldValue("serviceType", e.target.value)
                                                                    }
                                                                    else {
                                                                        handleChange(e)
                                                                        setFieldValue("serviceUrl", "")
                                                                    }
                                                                }}>
                                                                <option value="">--select--</option>
                                                                <option value="M">Menu</option>
                                                                <option value="T">Tile</option>
                                                            </Form.Select>
                                                        )}
                                                    </Field>
                                                    {errors.serviceType && touched.serviceType && (<small className="text-danger form-text">{errors.serviceType}{' '}</small>)}

                                                </Col>
                                                <Col xs={12} sm={12} md={12} lg={4} xl={4} xxl={4} className='justify content- items-center'>
                                                    <label htmlFor='serviceUrl'>Service URL :<span className="text-danger">*</span></label>
                                                    <Field as="input" name="serviceUrl" className="form-control" value={values?.serviceUrl}
                                                        onChange={(e) => {
                                                            if (isValidServiceUrl(e.target.value)) {
                                                                handleChange(e)
                                                            }
                                                        }}
                                                        disabled={values?.serviceType == 'M'}
                                                    />
                                                    {touched.serviceUrl && errors.serviceUrl && <small className="text-danger form-text">{errors.serviceUrl}</small>}
                                                </Col>
                                                <Col xs={12} sm={12} md={4} lg={4} xl={4} xxl={4} className='justify content- items-center'>
                                                    <label htmlFor='displayOrder'>Display order:<span className="text-danger">*</span></label>
                                                    <Field
                                                        type="text"
                                                        name="displayOrder"
                                                        value={values?.displayOrder}
                                                        className="form-control"
                                                        //maxLength={10}
                                                        onChange={(e) => {
                                                            if (OnlyNumbers(e.target.value)) {
                                                                handleChange(e)
                                                            }
                                                        }}
                                                    />
                                                    {touched.displayOrder && errors.displayOrder && <small className="text-danger form-text">{errors.displayOrder}</small>}

                                                </Col>
                                            </Row>
                                            <Row className='m-3'>
                                                <Col xs={12} sm={12} md={4} lg={4} xl={4} xxl={4} className='justify content- items-center mt-1'>
                                                    <label> Is Active &nbsp;<span className="text-danger">*</span> </label> &nbsp; &nbsp;&nbsp; &nbsp;&nbsp; &nbsp;&nbsp; &nbsp;
                                                    <Field type="radio" name="isActive" className="m-2" value={"true"}
                                                        onChange={(e) => {
                                                            handleChange(e)
                                                        }} /> <b>Yes</b>
                                                    <label>&nbsp; &nbsp;&nbsp; &nbsp;&nbsp; &nbsp;&nbsp; &nbsp;
                                                        <Field type="radio" name="isActive" className="m-2" value={"false"}
                                                            onChange={(e) => {
                                                                handleChange(e)
                                                            }} /> <b>No</b> </label> &nbsp; &nbsp;
                                                    {errors.isActive && touched.isActive && (<small className="text-danger form-text">{errors.isActive}{" "} </small>)}
                                                </Col>
                                            </Row>
                                            <Row className='m-3'>




                                            </Row>
                                            <Row>
                                                <Col xs={12} sm={12} md={8} lg={8} xl={8} xxl={8}>
                                                </Col>

                                                <Col xs={12} sm={12} md={4} lg={4} xl={4} xxl={4} className='justify content- items-end'>
                                                    <Button type='submit'>{values?.isEdit ? "Update " : "Save "}</Button> &nbsp; &nbsp;
                                                    <Button type='button' variant='warning' onClick={() => { setshowModal(false) }}>Cancel</Button>
                                                </Col>
                                            </Row>
                                        </form>
                                    )}
                                </Formik>


                            </Container>
                        </Modal.Body>
                    </Modal>
                </Container>
            </div>
        </>
    )
}

export default ServiceMaster
