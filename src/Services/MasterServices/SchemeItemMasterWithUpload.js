import { ErrorMessage, Field, Formik } from 'formik';
import React, { useEffect, useState } from 'react';
import { Button, Col, Container, Modal, Row, Form } from "react-bootstrap";
import * as Yup from 'yup';
import { BiPlusCircle } from 'react-icons/bi';
import masterService from '../CommonServices/masterService';
import { DETAILS_OF_WORK_LENGTH, EDIT_ICON, getAttachmentsData, isValidNumberWithZero, remaininCharacters, showNotification } from '../CommonServices/commonFunctions';
import FormHeader from '../../Components/Header/FormHeader';
import StickyRowTopStrip from '../../Components/utils/StickyRowTopStrip';
import ConfirmationModal from '../CommonServices/ConfirmationDialog';


import { BACK_ICON, HOME_ICON } from '../../Services/CommonServices/commonFunctions';
// import { LOGIN_DASHBOARD_URL } from './URL/UIURLS';
import { LOGIN_DASHBOARD_URL } from '../../Components/utils/URL/UIURLS';
import { MdClose } from 'react-icons/md';
import { BsFillPlusCircleFill } from 'react-icons/bs';
import REGTable from '../Tables/RegularTable';



const SchemeItemMasterWithUpload = ({ props, homeScreen }) => {
    const [schemeMasterData, setSchemeMasterData] = useState([]);
    const [show, setShow] = useState(false);
    const [showModal, setshowModal] = useState(false);
    const [cancelIndex, setCancelIndex] = useState('')
    const [row, setRow] = useState('')
    const [schemMaxId, setSchemMaxId] = useState();

    const [initialValues, setInitialValues] = useState({
        itemId: "",
        itemName: "",
        itemSlNo: schemMaxId,
        itemDescription: "",
        isEdit: false,
        isSummaryDynamic: '',
        isDetailsDynamic: '',
        detailsFile: '',
        summaryFile: '',
        summaryDynamicUrl: '',
        detailsDynamicUrl: '',
        isHavingDashboardUrl: 'N',
        dashboardUrl: ''
    });

    const columns = [
        {
            id: "Sl.No",
            width: "10%",
            Header: () => <div style={{ textAlign: "center" }}>S.No</div>,
            Footer: "",
            accessor: (originalRow, index) => index + 1,
            Cell: ({ cell: { value } }) => (
                <div style={{ textAlign: "center" }}>{value}</div>
            ),
        },
        // {
        //     id: "Item Sl.No",
        //     Header: () => <div style={{ textAlign: "center" }}>Sl.No</div>,
        //     Footer: "",
        //     accessor: (originalRow, index) => originalRow?.itemSlNo,
        //     Cell: ({ cell: { value } }) => (
        //         <div style={{ textAlign: "center" }}>{value}</div>
        //     ),
        // },
        {
            id: "Item Id",
            width: "10%",
            Header: () => <div style={{ textAlign: "center" }}>Item Id</div>,

            Footer: "",
            accessor: (originalRow, index) => originalRow?.itemId,
            Cell: ({ cell: { value } }) => (
                <div style={{ textAlign: "center" }}>{value}</div>
            ),
        },

        // {
        //     id: "Item Name",
        //     Header: () => <div style={{ textAlign: "left" }}>Item Name</div>,

        //     Footer: "",
        //     accessor: (originalRow, index) => originalRow?.itemName,
        //     Cell: ({ cell: { value } }) => (
        //         <div style={{ textAlign: "left" }}>{value}</div>
        //     ),
        // },
        {
            id: "Item",
            width: "70%",
            Header: () => <div style={{ textAlign: "left" }}>Item ( Name + Description )</div>,

            Footer: "",
            accessor: (originalRow, index) => originalRow?.itemName + ' - ' + originalRow?.itemDescription,
            Cell: ({ cell: { value } }) => (
                <div style={{ textAlign: "left" }}>{value}</div>
            ),
        },


        {
            id: "Action",
            width: "10%",
            Header: () => <div style={{ textAlign: "center" }}>Upload</div>,

            accessor: (originalRow, index) => (
                <div style={{ textAlign: "center" }}>
                    <EDIT_ICON
                        size="20"
                        className="text-primary"
                        onClick={() => {
                            onClickEditData(originalRow);
                        }}
                    />
                    {/* <REMOVE_ICON size="20" className="text-danger" onClick={() => {
                        setRow(originalRow)
                        setCancelIndex(index)
                        setShow(true)
                    }} /> */}
                </div>
            ),
            button: true,
        },
    ];

    const getSchemeMst = () => {
        if (localStorage?.getItem("roleId") == 9) {
            masterService.getSchemeItemMst().then((res) => {
                setSchemeMasterData(res?.data);
            });
        }
        else {
            masterService.getSchemeItemMstIsDynamicFalse().then((res) => {
                setSchemeMasterData(res?.data);
            });
        }
    };
    const getMaximumSchemeId = () => {
        masterService.getMaxSchemeItemId().then((res) => {
            setSchemMaxId(res?.data);
        });
    };
    const onAddClick = (originalRow) => {
        getMaximumSchemeId();
        setInitialValues({
            ...initialValues,
            itemId: "",
            itemName: "",
            itemSlNo: schemMaxId,
            itemDescription: "",
            isEdit: false,
            isDetailsDynamic: '',
            isSummaryDynamic: '',
            detailsFile: '',
            summaryFile: '',
            detailsDynamicUrl: '',
            summaryDynamicUrl: '',
            isHavingDashboardUrl: 'N',
            dashboardUrl: ''
        });
        setshowModal(true);
    };

    useEffect(() => {
        getSchemeMst();
        getMaximumSchemeId();
    }, []);

    const onClickSaveData = (values) => {
        let formData = new FormData();

        Object.keys(values).forEach(key => {
            if (values[key] != null && values[key] !== '' && values[key] !== undefined) {

                if (key === 'detailsFile' || key === 'summaryFile') {
                    if (typeof values[key] !== 'string') {
                        formData.append(key, values[key]);
                    } else {
                        console.log(`${key} is a string:`, values[key]);
                    }
                } else {
                    formData.append(key, values[key]);
                }
            }
        });

        formData.append('isDetailsDynamic', values?.isDetailsDynamic == "true" ? true : false)
        formData.append('isSummaryDynamic', values?.isSummaryDynamic == "true" ? true : false)

        if (values?.isEdit) {
            masterService.UpdateSchemeItemMst(values?.itemSlNo, formData,).then((res) => {
                if (res?.data?.status === "success") {
                    showNotification("success", res?.data?.message);
                    getSchemeMst();
                    setshowModal(false);
                } else {
                    showNotification("warning", res?.data?.message);
                }
            });
        }
        else {
            masterService.SaveSchemeItemMst(formData).then((res) => {
                if (res?.data?.status === "success") {
                    showNotification("success", res?.data?.message);
                    getSchemeMst();
                    getMaximumSchemeId();
                    setshowModal(false);
                } else {
                    showNotification("warning", res?.data?.message);
                }
            });
        }





    };

    const onClickEditData = (originalRow) => {
        setInitialValues({
            ...initialValues,
            itemId: originalRow?.itemId,
            itemName: originalRow?.itemName,
            itemSlNo: originalRow?.itemSlNo,
            itemDescription: originalRow?.itemDescription,
            detailsFile: originalRow?.detailsFile,
            summaryFile: originalRow?.summaryFile,
            detailsDynamicUrl: originalRow?.detailsDynamicUrl,
            summaryDynamicUrl: originalRow?.summaryDynamicUrl,
            isDetailsDynamic: originalRow?.isDetailsDynamic == true ? "true" : "false",
            isSummaryDynamic: originalRow?.isSummaryDynamic == true ? "true" : "false",
            isHavingDashboardUrl: originalRow?.isHavingDashboardUrl,
            dashboardUrl: originalRow?.dashboardUrl,
            isEdit: true,
        });
        setshowModal(true);
    };



    const onClickDeleteData = () => {
        setShow(false)
        let array = [...schemeMasterData];
        masterService.DeleteSchemeItemMst(row?.itemSlNo).then(res => {
            if (res?.data?.status === 'success') {
                showNotification("success", res.data.message)
                array.splice(cancelIndex, 1);
                setSchemeMasterData(array)
                getSchemeMst()


            }
            else {
                showNotification("error", res.data.message)
            }
        })
    }

    const localHistory = window.history;


    return (
        <>
            <div>
                <FormHeader formHeading=""></FormHeader>
                <Container fluid className='outer-page-content-container-big-large-withoutstyle'>
                    <Row className='mb-4'>
                        <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12} className="page-titlespacing mb-0 ">
                            <div className='d-flex justify-content-between'>
                                {/* <div className="inner-herbpage-service-title-menu m-0">
                                    <h1 className=''>Item Master</h1>
                                </div> */}
                                {/* <div className='mt-5'>
                                    {
                                        homeScreen ?
                                            <Button type='primary' size='sm' onClick={() => window.location.href = LOGIN_DASHBOARD_URL}> <BACK_ICON size={18} /> BACK </Button>
                                            : <Button type='primary' size='sm' onClick={() => history.goBack()}> <BACK_ICON size={18} /> BACK </Button>
                                    }
                                </div> */}
                            </div>
                        </Col>
                    </Row>
                </Container>

                <Container fluid className='outer-page-content-container-big-large'>
                    <StickyRowTopStrip title={"Upload Documents"} />
                    <Row className="mb-2">
                        <Col xs={12} sm={12} md={12} lg={9} xl={9} xxl={9}>
                        </Col>
                        <Col xs={12} sm={12} md={3} lg={3} xl={3} xxl={3} style={{ textAlign: 'right' }} >

                            {localStorage?.getItem("roleId") == 9 &&
                                <button onClick={() => { onAddClick() }} className='btn btn-warning'>
                                    <BsFillPlusCircleFill className='me-2 fs-6' />Add Item
                                </button>
                            }

                            {/* <Button size='sm' variant="primary" onClick={() => {
                                onAddClick()
                            }}> <BiPlusCircle />Add Item</Button>&nbsp; */}
                        </Col>
                    </Row>

                    {/* <Row> */}

                    <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12} className="mt-2">
                        <REGTable
                            columns={columns}
                            data={schemeMasterData}
                            pagination={true}
                            paginationPerPage="10"
                            persistTableHead={true}
                        />
                    </Col>
                    {/* </Row> */}
                </Container>



                <Modal size="xl"
                    aria-labelledby="contained-modal-title-vcenter"
                    centered
                    show={showModal}>
                    <Modal.Header className='d-flex justify-content-between'>
                        <Modal.Title>{initialValues?.isEdit === true ? "Edit " : "Add "} Item</Modal.Title>
                        <div className=''><Button
                            type="button"
                            variant="danger"
                            onClick={() => {
                                setshowModal(false);
                            }}
                        >
                            Close
                        </Button></div>
                    </Modal.Header>
                    <Modal.Body>
                        <Container className='outer-page-content-container-big-large-withoutstyle'>

                            <Formik initialValues={initialValues}
                                enableReinitialize={true}
                                validationSchema={Yup.object().shape({
                                    itemId: Yup.number().nullable().required("Required"),
                                    itemSlNo: Yup.number().nullable().required("Required"),
                                    itemName: Yup.string().nullable().required("Required"),
                                    itemDescription: Yup.string().nullable().required('Required'),
                                    isDetailsDynamic: Yup.string().nullable().required("Required"),
                                    isSummaryDynamic: Yup.string().nullable().required("Required"),
                                    detailsDynamicUrl: Yup.string().nullable().when("isDetailsDynamic", {
                                        is: (item) => (item) == "true",
                                        then: Yup.string().nullable().required('Required'),
                                    }),
                                    summaryDynamicUrl: Yup.string().nullable().when("isSummaryDynamic", {
                                        is: (item) => (item) == "true",
                                        then: Yup.string().nullable().required('Required'),
                                    }),

                                    detailsFile: Yup.mixed().when(['isDetailsDynamic', 'isEdit'], {
                                        is: (isDetailsDynamic, isEdit) => isDetailsDynamic === "false" && isEdit === false,
                                        then: Yup.mixed()
                                            .nullable()
                                            .required('Required!')
                                            .test('format', 'Please choose a file type PDF only', (value) => {
                                                return value && value.name.split('.').pop() === 'pdf';
                                            })
                                            //   .test('filesize', 'File size should be less than 1MB', (value) => {
                                            //     return value && value.size < 1000000; 
                                            //   })
                                            .required('Required!'),
                                    }),

                                    summaryFile: Yup.mixed().when(['isSummaryDynamic', 'isEdit'], {
                                        is: (isSummaryDynamic, isEdit) => isSummaryDynamic === "false" && isEdit === false,
                                        then: Yup.mixed()
                                            .nullable()
                                            .required('Required!')
                                            .test('format', 'Please choose a file type PDF only', (value) => {
                                                return value && value.name.split('.').pop() === 'pdf';
                                            })
                                            //   .test('filesize', 'File size should be less than 1MB', (value) => {
                                            //     return value && value.size < 1000000; 
                                            //   })
                                            .required('Required!'),
                                    }),



                                })}

                                onSubmit={(values, { resetForm }) => {
                                    onClickSaveData(values)
                                }}
                            >
                                {({ errors, handleSubmit, touched, values, setFieldValue, handleChange, setValues }) => (

                                    <form noValidate onSubmit={handleSubmit}
                                    >

                                        {/* {JSON.stringify(errors)} */}
                                        <Row className='my-3'>
                                            <Col xs={12} sm={12} md={4} lg={4} xl={4} xxl={4} className='mb-2'>
                                                <label className='fw-bold' htmlFor="itemSlNo">
                                                    Item SlNo:<span className="text-danger">*</span>
                                                </label>
                                                <Field
                                                    type="text"
                                                    name="itemSlNo"
                                                    value={values?.itemSlNo}
                                                    className="form-control"
                                                    // maxLength={10}
                                                    // disabled={values?.isEdit}
                                                    disabled

                                                    onChange={(e) => {
                                                        if (isValidNumberWithZero(e.target.value)) {
                                                            handleChange(e)
                                                        }
                                                    }}
                                                />
                                                {touched.itemSlNo && errors.itemSlNo && (
                                                    <small className="text-danger form-text">
                                                        {errors.itemSlNo}
                                                    </small>
                                                )}
                                            </Col>
                                            <Col xs={12} sm={12} md={4} lg={4} xl={4} xxl={4} className='mb-2'>
                                                <label className='fw-bold' htmlFor="itemId">
                                                    Item Id:<span className="text-danger">*</span>
                                                </label>
                                                <Field
                                                    type="text"
                                                    name="itemId"
                                                    value={values?.itemId}
                                                    className="form-control"
                                                    // maxLength={10}
                                                    disabled={values?.isEdit}
                                                    // disabled

                                                    onChange={(e) => {
                                                        if (isValidNumberWithZero(e.target.value)) {
                                                            handleChange(e)
                                                            setFieldValue('itemName', e.target.value)
                                                        }
                                                    }}
                                                />
                                                {touched.itemId && errors.itemId && (
                                                    <small className="text-danger form-text">
                                                        {errors.itemId}
                                                    </small>
                                                )}
                                            </Col>
                                            <Col className='mb-2'>
                                                <label className='fw-bold' htmlFor='itemName'>Item Name:<span className="text-danger">*</span></label>
                                                <Field
                                                    type="text"
                                                    name="itemName"
                                                    value={values?.itemName}
                                                    className="form-control"
                                                    //maxLength={10}
                                                    disabled
                                                    onChange={(e) => {
                                                        handleChange(e)
                                                    }}
                                                />
                                                {touched.itemName && errors.itemName && <small className="text-danger form-text">{errors.itemName}</small>}

                                            </Col>

                                            <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12} className='mb-2'>
                                                <label className='fw-bold' htmlFor='itemDescription'>Item Descripton:<span className="text-danger">*</span></label>
                                                <Field
                                                    as="textarea"
                                                    name="itemDescription"
                                                    value={values?.itemDescription}
                                                    className="form-control"
                                                    //maxLength={10}
                                                    disabled={localStorage?.getItem("roleId") != 9}
                                                    onChange={(e) => {
                                                        if ((e.target.value)) {
                                                            handleChange(e)
                                                        }
                                                    }}
                                                />
                                                {touched.itemDescription && errors.itemDescription && <small className="text-danger form-text">{errors.itemDescription}</small>}

                                            </Col>

                                            <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12} className='mb-2'>
                                                <label className='fw-bold'>Item:<span className="text-danger">*</span></label>
                                                <Field
                                                    type="text"
                                                    className="form-control"
                                                    value={values?.itemName + ' - ' + values?.itemDescription}
                                                    //maxLength={10}
                                                    disabled
                                                />
                                            </Col>

                                        </Row>

                                        {localStorage?.getItem("roleId") == 9 &&
                                            <Row className='my-3'>
                                                <Col xs={12} sm={12} md={6} lg={6} xl={6} xxl={6} className='justify content- items-center mt-1'>
                                                    <label> Is Summary Dynamic &nbsp;<span className="text-danger">*</span> </label> &nbsp; &nbsp;&nbsp; &nbsp;&nbsp; &nbsp;&nbsp; &nbsp;
                                                    <Field type="radio" name="isSummaryDynamic" className="m-2" value={"true"}
                                                        disabled={localStorage?.getItem("roleId") != 9}
                                                        onChange={(e) => {
                                                            handleChange(e)
                                                        }} /> <b>Yes</b>
                                                    <label>&nbsp; &nbsp;&nbsp; &nbsp;&nbsp; &nbsp;&nbsp; &nbsp;
                                                        <Field type="radio" name="isSummaryDynamic" className="m-2" value={"false"}
                                                            disabled={localStorage?.getItem("roleId") != 9}
                                                            onChange={(e) => {
                                                                handleChange(e)
                                                            }} /> <b>No</b> </label> &nbsp; &nbsp;
                                                    {errors.isSummaryDynamic && touched.isSummaryDynamic && (<small className="text-danger form-text">{errors.isSummaryDynamic}{" "} </small>)}
                                                </Col>
                                            </Row>
                                        }




                                        {(values?.isSummaryDynamic == false || values?.isSummaryDynamic == "false") && values?.isSummaryDynamic != "" &&
                                            <Row className='my-3'>
                                                <Col xs={12} sm={12} md={12} lg={4} xl={4} xxl={4}>
                                                    <label htmlFor="summaryFile">Summary File <span className="text-danger">*</span></label>
                                                    <input type="file" accept='.pdf' className="form-control" name={`summaryFile`}
                                                        onChange={e => {
                                                            const { name } = e.target;
                                                            const file = e.target.files[0];
                                                            if (file) {
                                                                const size = file.size;
                                                                const fileName = file.name;
                                                                // if (size < 1000000) {
                                                                setFieldValue(name, file);
                                                                setFieldValue("summaryFileName", fileName)
                                                                console.log("Uploaded file:", fileName);
                                                                // } else {
                                                                //     showNotification("error", "File Must be Less than 1 MB");
                                                                //     e.target.files = null;
                                                                // }
                                                            }
                                                        }} />
                                                    {values.isEdit ? <p className="mt-2"> Existing File: <a href={''} about="_blank" style={{ textDecoration: 'none' }}
                                                        onClick={(e) => { e.preventDefault(); getAttachmentsData(values?.summaryFile) }} > Summary File </a> </p> : null}
                                                    <small className="text-danger form-text"><ErrorMessage name={`summaryFile`} /></small>
                                                </Col>
                                            </Row>
                                        }



                                        {(values?.isSummaryDynamic == true || values?.isSummaryDynamic == "true") && values?.isSummaryDynamic != "" &&
                                            <>
                                                {localStorage?.getItem("roleId") == 9 &&
                                                    <Row className='my-3'>
                                                        <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                                                            <label class="fw-bold" htmlFor="summaryDynamicUrl">
                                                                Summary Dynamic Url:
                                                                {/* {remaininCharacters(DETAILS_OF_WORK_LENGTH, values?.summaryDynamicUrl)} */}
                                                            </label>
                                                            <Form.Control as="textarea" name="summaryDynamicUrl"
                                                                value={values?.summaryDynamicUrl
                                                                }
                                                                className="form-control"
                                                                maxLength={DETAILS_OF_WORK_LENGTH}
                                                                onChange={(e) => {
                                                                    handleChange(e);
                                                                }}
                                                            />
                                                            {touched.summaryDynamicUrl && errors.summaryDynamicUrl && (<small className="text-danger form-text">
                                                                {errors.summaryDynamicUrl}  </small>)}
                                                        </Col>
                                                    </Row>
                                                }
                                            </>
                                        }

                                        {localStorage?.getItem("roleId") == 9 &&
                                            <Row className='my-3'>
                                                <Col xs={12} sm={12} md={6} lg={6} xl={6} xxl={6} className='justify content- items-center mt-1'>
                                                    <label> Is Details Dynamic &nbsp;<span className="text-danger">*</span> </label> &nbsp; &nbsp;&nbsp; &nbsp;&nbsp; &nbsp;&nbsp; &nbsp;
                                                    <Field type="radio" name="isDetailsDynamic" className="m-2" value={"true"}
                                                        disabled={localStorage?.getItem("roleId") != 9}
                                                        onChange={(e) => {
                                                            handleChange(e)
                                                        }} /> <b>Yes</b>
                                                    <label>&nbsp; &nbsp;&nbsp; &nbsp;&nbsp; &nbsp;&nbsp; &nbsp;
                                                        <Field type="radio" name="isDetailsDynamic" className="m-2" value={"false"}
                                                            disabled={localStorage?.getItem("roleId") != 9}
                                                            onChange={(e) => {
                                                                handleChange(e)
                                                            }} /> <b>No</b> </label> &nbsp; &nbsp;
                                                    {errors.isDetailsDynamic && touched.isDetailsDynamic && (<small className="text-danger form-text">{errors.isDetailsDynamic}{" "} </small>)}
                                                </Col>
                                            </Row>
                                        }


                                        {(values?.isDetailsDynamic == false || values?.isDetailsDynamic == "false") && values?.isDetailsDynamic != "" &&
                                            <Row className='my-3'>
                                                <Col xs={12} sm={12} md={12} lg={4} xl={4} xxl={4}>
                                                    <label htmlFor="detailsFile">Details File<span className="text-danger">*</span></label>
                                                    <input type="file" accept='.pdf' className="form-control" name={`detailsFile`}
                                                        onChange={e => {
                                                            const { name } = e.target;
                                                            const file = e.target.files[0];
                                                            if (file) {
                                                                const size = file.size;
                                                                const fileName = file.name;
                                                                // if (size < 1000000) {
                                                                setFieldValue(name, file);
                                                                setFieldValue("detailsFileName", fileName)
                                                                console.log("Uploaded file:", fileName);
                                                                // } else {
                                                                //     showNotification("error", "File Must be Less than 1 MB");
                                                                //     e.target.files = null;
                                                                // }
                                                            }
                                                        }} />
                                                    {values.isEdit ? <p className="mt-2"> Existing File: <a href={''} about="_blank" style={{ textDecoration: 'none' }}
                                                        onClick={(e) => { e.preventDefault(); getAttachmentsData(values?.detailsFile) }} > Details File </a> </p> : null}
                                                    <small className="text-danger form-text"><ErrorMessage name={`detailsFile`} /></small>
                                                </Col>
                                            </Row>
                                        }


                                        {(values?.isDetailsDynamic == true || values?.isDetailsDynamic == "true") && values?.isDetailsDynamic != "" &&

                                            <>
                                                {localStorage?.getItem("roleId") == 9 &&
                                                    <Row className='my-3'>
                                                        <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                                                            <label class="fw-bold" htmlFor="detailsDynamicUrl">
                                                                Details Dynamic Url:
                                                                {/* {remaininCharacters(DETAILS_OF_WORK_LENGTH, values?.detailsDynamicUrl)} */}
                                                            </label>
                                                            <Form.Control as="textarea" name="detailsDynamicUrl"
                                                                value={values?.detailsDynamicUrl
                                                                }
                                                                className="form-control"
                                                                maxLength={DETAILS_OF_WORK_LENGTH}
                                                                onChange={(e) => {
                                                                    handleChange(e);
                                                                }}
                                                            />
                                                            {touched.detailsDynamicUrl && errors.detailsDynamicUrl && (<small className="text-danger form-text">
                                                                {errors.detailsDynamicUrl}  </small>)}
                                                        </Col>
                                                    </Row>
                                                }
                                            </>
                                        }

                                        {localStorage?.getItem("roleId") == 9 &&
                                            <Row className='my-3'>
                                                <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                                                    <label class='fw-bold' htmlFor='isHavingDashboardUrl'>View / Dashboard:
                                                        <span className='text-danger'>*</span>
                                                    </label>
                                                    <Form.Select
                                                        name='isHavingDashboardUrl'
                                                        value={values?.isHavingDashboardUrl}
                                                        onChange={(e) => {
                                                            const { name, value } = e.target
                                                            handleChange(e)
                                                            // setFieldValue('isHavingDashboardUrl', e.target.value)
                                                        }}
                                                    >
                                                        <option value='N'>None</option>
                                                        <option value='V'>View</option>
                                                        <option value='D'>Dashboard</option>
                                                    </Form.Select>
                                                </Col>
                                                <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                                                    {
                                                        values?.isHavingDashboardUrl == "D" ? <>
                                                            <label class="fw-bold" htmlFor="dashboardUrl">
                                                                Dashboard Url:
                                                                {/* {remaininCharacters(DETAILS_OF_WORK_LENGTH, values?.dashboardUrl)} */}
                                                            </label>
                                                            <Form.Control as="textarea" name="dashboardUrl"
                                                                value={values?.dashboardUrl}
                                                                className="form-control"
                                                                // maxLength={DETAILS_OF_WORK_LENGTH}
                                                                onChange={(e) => {
                                                                    handleChange(e);
                                                                }}
                                                            />
                                                        </> : <></>
                                                    }
                                                </Col>
                                            </Row>
                                        }

                                        <Row className='my-3'>
                                            <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12} className="text-end">
                                                <Button type="submit" size='sm'>
                                                    {values?.isEdit ? "Update " : "Save "}
                                                </Button>
                                                &nbsp; &nbsp; &nbsp;
                                                <Button
                                                    type="button" size='sm'
                                                    variant="warning"
                                                    onClick={() => {
                                                        setshowModal(false);
                                                    }}
                                                >
                                                    Cancel
                                                </Button>
                                            </Col>

                                        </Row>
                                    </form>
                                )}
                            </Formik>
                        </Container>
                    </Modal.Body>
                </Modal>
                <ConfirmationModal show={show} message="Are you sure want to proceed?" cancel={() => setShow(false)}
                    confirm={() => {
                        onClickDeleteData()
                    }}
                />
            </div>
        </>

    )
}
export default SchemeItemMasterWithUpload;