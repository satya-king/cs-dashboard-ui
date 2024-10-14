import { ErrorMessage, Field, Formik } from 'formik';
import React, { useEffect, useState } from 'react';
import { Button, Col, Container, Form, Modal, Row } from "react-bootstrap";
import * as Yup from 'yup';
import { DETAILS_OF_WORK_LENGTH, EDIT_ICON, isValidNumberWithZero, REMOVE_ICON, showNotification  } from '../CommonServices/commonFunctions';
import { BiPlusCircle } from 'react-icons/bi';
import FormHeader from '../../Components/Header/FormHeader';
import masterService from '../CommonServices/masterService';
import ConfirmationModal from '../CommonServices/ConfirmationDialog';
import StickyRowTopStrip from '../../Components/utils/StickyRowTopStrip';
import REGTable from '../Tables/RegularTable';

const SmsMaster = (props) => {
    const [SmsMasterList, setSmsMasterList] = useState([]);
    const [show, setShow] = useState(false);
    const [cancelIndex, setCancelIndex] = useState('')
    const [showModal, setShowModal] = useState(false)
    const [row, setRow] = useState([]);

    const [initialValues, setInitialValues] = useState({
        registeredTemplate: '',
        templateId: '',
        smsChannel: '',
        noOfVariable: '',
        displayOrder: '',
        smsTemplateId: '',

    })

    const channelList = [
        'CDAC',
        'STRIKER'
    ]
    const Variables = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10]

    const columns = React.useMemo(
        () => [
            {
                Header: 'S.No',
                accessor: (originalRow, i) => i + 1,
            },

            {
                id: 'Registered Template ',
                Header: () => (<div style={{ textAlign: "left" }}>Registered Template</div>),
                accessor: (originalRow) => originalRow?.registeredTemplate || '-',
                Cell: ({ cell: { value } }) => (< div style={{ textAlign: "left" }} >{value}</div>),
                width: '170px',
            },
            {
                id: 'Template Id',
                Header: () => (<div style={{ textAlign: "left" }}>Template Id</div>),
                accessor: (originalRow) => originalRow?.templateId || '-',
                Cell: ({ cell: { value } }) => (< div style={{ textAlign: "left" }} >{value}</div>),
            },
            {
                id: 'SMS Channel',
                Header: () => (<div style={{ textAlign: "left" }}>SMS Channel</div>),
                accessor: (originalRow) => originalRow?.smsChannel || '-',
                Cell: ({ cell: { value } }) => (< div style={{ textAlign: "left" }} >{value}</div>),
                width: '170px',
            },
            {
                id: 'No.Of Variables',
                Header: () => (<div style={{ textAlign: "center" }}>No.Of.Variables</div>),
                accessor: (originalRow) => originalRow?.noOfVariable || '-',
                Cell: ({ cell: { value } }) => (< div style={{ textAlign: "center" }} >{value}</div>),
                width: '170px',
            },

            {
                id: 'Display Order',
                Header: () => (<div style={{ textAlign: "center" }}>Display Order</div>),
                accessor: (originalRow) => originalRow?.displayOrder || '-',
                Cell: ({ cell: { value } }) => (< div style={{ textAlign: "center" }} >{value}</div>),
                width: '170px',
            },
            {
                id: 'Action',
                Header: () => (<div style={{ textAlign: "center" }}>Action</div>),
                accessor: (originalRow, index) =>
                    <div style={{ textAlign: "center" }}>
                        <EDIT_ICON size="20" className="text-primary" onClick={() => {
                             onEditClick(originalRow) 
                        }} />
                        <REMOVE_ICON size="20" className="text-danger" onClick={() => {
                            setRow(originalRow)
                            setCancelIndex(index)
                            setShow(true)
                        }} />
                    </div>,
                button: true,
            }
        ],
        [],
    )

    useEffect(() => {
        getOnClick()
    }, [])

    const getOnClick = () => {
        masterService.getSmsMaster().then(res => {
            setSmsMasterList(res?.data)
        })
    }

    const onClickAdd = (values) => {
        setInitialValues({
            ...initialValues, isEdit: false, registeredTemplate: '', templateId: '', smsChannel: '', noOfVariable: '', displayOrder: '',
        })
        setShowModal(true)
    }

    const onEditClick = (originalRow) => {
        setInitialValues({
            ...initialValues, isEdit: true, registeredTemplate: originalRow?.registeredTemplate, templateId: originalRow?.templateId, smsChannel: originalRow?.smsChannel, noOfVariable: originalRow?.noOfVariable, displayOrder: originalRow?.displayOrder,smsTemplateId:originalRow?.smsTemplateId
        })
        setShowModal(true)
    }


    const onClickConfirm = (values) => {
        let userData = { ...values }
        if (values?.isEdit) {
            masterService.updateSmsMaster(values?.smsTemplateId,userData).then(res => {
                if (res?.data?.status === 'success') {
                    showNotification('success', res?.data?.message)
                    setShowModal(false)
                    getOnClick()
                }
                else {
                    showNotification("error", res?.data?.message)
                }
            })
        } else {
            masterService.saveSmsMaster(userData).then(res => {
                if (res?.data?.status === 'success') {
                    showNotification('success', res?.data)
                    setShowModal(false)
                    setSmsMasterList([...SmsMasterList, userData])
                    getOnClick()

                }
                else {
                    showNotification("error", res?.data?.message)
                }
            })
        }
    }

    const onClickRemove = (row) => {
        masterService.deleteSmsMaster(row?.smsTemplateId).then(res => {
            if (res?.data?.status === 'success') {
                showNotification("success", res.data.message)
                getOnClick()
                setShow(false)  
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
                                <h1 className=''>SMS Master</h1>
                            </div>
                        </Col>
                    </Row>
                </Container>

                <Container className='outer-page-content-container-big-large'>
                    <StickyRowTopStrip />
                    <Row className="mb-5">
                        <Col xs={12} sm={12} md={12} lg={9} xl={9} xxl={9}>
                        </Col>
                        <Col xs={12} sm={12} md={3} lg={3} xl={3} xxl={3} style={{ textAlign: 'right' }} >
                            <Button size='sm' variant="primary" onClick={() => {
                                onClickAdd()
                            }}> <BiPlusCircle />Add </Button>&nbsp;
                        </Col>
                    </Row>

                    <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                        <REGTable
                            columns={columns}
                            data={SmsMasterList}
                            pagination={true}
                            paginationPerPage="10"
                            persistTableHead={true}
                        />
                    </Col>
                </Container>

                <ConfirmationModal show={show} message="Are you sure want to proceed?" cancel={() => setShow(false)}
                    confirm={() => {
                        onClickRemove(row)
                    }}
                />

                <Modal size="xl"
                    aria-labelledby="contained-modal-title-vcenter"
                    centered
                    show={showModal}>
                    <Modal.Header>
                        <Modal.Title>{initialValues?.isEdit === true ? "Edit SMS" : "Add SMS"}</Modal.Title>
                    </Modal.Header>
                    <Modal.Body>
                        <Container>

                            <Formik initialValues={initialValues}
                                enableReinitialize={true}
                                validationSchema={Yup.object().shape({
                                    registeredTemplate: Yup.string().nullable().required('Required'),
                                    smsChannel: Yup.string().nullable().required('Required'),
                                    templateId: Yup.string().nullable().required('Required'),
                                    noOfVariable: Yup.string().nullable().required('Required'),
                                    displayOrder: Yup.string().nullable().required('Required'),
                                })}

                                onSubmit={(values, { resetForm }) => {
                                    onClickConfirm(values)
                                }}
                            >
                                {({ errors, handleSubmit, touched, values, setFieldValue, handleChange, setValues }) => (

                                    <form noValidate onSubmit={handleSubmit}
                                    >
                                        <Row className='m-3'>
                                            <Col xs={12} sm={12} md={4} lg={8} xl={8} xxl={8}>
                                                <label htmlFor='registeredTemplate'>Registered Template:<span className="text-danger">*</span></label>
                                                <Field
                                                    as="textarea"
                                                    name="registeredTemplate"
                                                    value={values?.registeredTemplate}
                                                    className="form-control"
                                                    maxLength={DETAILS_OF_WORK_LENGTH}
                                                    onChange={(e) => {
                                                            handleChange(e)
                                                        
                                                    }}
                                                />
                                                {touched.registeredTemplate && errors.registeredTemplate && <small className="text-danger form-text">{errors.registeredTemplate}</small>}

                                            </Col> 
                                            <Col xs={12} sm={12} md={4} lg={4} xl={4} xxl={4}>
                                                <label htmlFor='templateId'>template Id:<span className="text-danger">*</span></label>
                                                <Field
                                                    type="text"
                                                    name="templateId"
                                                    value={values?.templateId}
                                                    className="form-control"
                                                   
                                                    onChange={(e) => {
                                                            handleChange(e)
                                                    }}
                                                />
                                                {touched.templateId && errors.templateId && <small className="text-danger form-text">{errors.templateId}</small>}

                                            </Col>
                                     </Row>
                                        <Row className='m-3'>
                                            <Col xs={12} sm={12} md={4} lg={4} xl={4} xxl={4} >
                                                <label htmlFor='smsChannel'>SMS Channel:<span className="text-danger">*</span></label>
                                                <Field name="smsChannel" value={values?.smsChannel}
                                                    className="form-control mt-2"
                                                >
                                                    {({ field, form }) => (
                                                        <Form.Select {...field} value={values?.smsChannel}
                                                            onChange={(e) => { handleChange(e) }}
                                                        >
                                                            <option value="">--select--</option>
                                                            {
                                                                channelList?.map((item, index) => (
                                                                    <option value={item} key={item}>{item}</option>
                                                                ))
                                                            }
                                                        </Form.Select>
                                                    )}
                                                </Field>
                                                <small className="text-danger form-text"><ErrorMessage name="smsChannel" /></small>
                                            </Col>

                                            <Col xs={12} sm={12} md={4} lg={4} xl={4} xxl={4} >
                                                <label htmlFor='noOfVariable'>No.Of.Variables:<span className="text-danger">*</span></label>
                                                <Field name="noOfVariable" value={values?.noOfVariable}
                                                    className="form-control mt-2">
                                                    {({ field, form }) => (
                                                        <Form.Select {...field} value={values?.noOfVariable}
                                                            onChange={(e) => { handleChange(e) }}
                                                        >
                                                            <option value="">--select--</option>
                                                            {
                                                                Variables?.map((item, index) => (
                                                                    <option value={item} key={item}>{item}</option>
                                                                ))
                                                            }
                                                        </Form.Select>
                                                    )}
                                                </Field>
                                                <small className="text-danger form-text"><ErrorMessage name="noOfVariable" /></small>
                                            </Col>
                                            <Col xs={12} sm={12} md={4} lg={4} xl={4} xxl={4}>
                                                <label htmlFor='displayOrder'>Display order:<span className="text-danger">*</span></label>
                                                <Field
                                                    type="text"
                                                    name="displayOrder"
                                                    value={values?.displayOrder}
                                                    className="form-control"
                                                    maxLength={10}
                                                    onChange={(e) => {
                                                        if (isValidNumberWithZero(e.target.value)) {
                                                            handleChange(e)
                                                        }
                                                    }}
                                                />
                                                {touched.displayOrder && errors.displayOrder && <small className="text-danger form-text">{errors.displayOrder}</small>}
                                            </Col>
                                        </Row>
                                
                                        <Row className='m-3'>
                                            <Col xs={12} sm={12} md={9} lg={9} xl={9} xxl={9}></Col>
                                            <Col xs={12} sm={12} md={1} lg={1} xl={1} xxl={1}>
                                                <Button variant="warning" onClick={() => setShowModal(false)} style={{ marginTop: '22px' }}>Cancel</Button>
                                            </Col>
                                            <Col xs={12} sm={12} md={1} lg={1} xl={1} xxl={1}>
                                                {values?.isEdit ?
                                                    <Button type="submit" variant="primary" style={{ marginTop: '22px' }}>Update </Button> :
                                                    <Button type="submit" variant="primary" style={{ marginTop: '22px' }}>Save </Button>
                                                }
                                            </Col>
                                        </Row>
                                    </form>
                                )}
                            </Formik>
                        </Container>
                    </Modal.Body>
                </Modal>
                <Row style={{ marginBottom: '1em' }}></Row>
            </div>
        </>

    )
}
export default SmsMaster;