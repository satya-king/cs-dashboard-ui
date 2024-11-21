import { Field, Formik } from 'formik';
import React, { useEffect, useState } from 'react';
import { Button, Col, Container, Modal, Row } from "react-bootstrap";
import * as Yup from 'yup';
import { BiPlusCircle } from 'react-icons/bi';
import masterService from '../CommonServices/masterService';
import { EDIT_ICON, isValidNumberWithZero, showNotification } from '../CommonServices/commonFunctions';
import FormHeader from '../../Components/Header/FormHeader';
import StickyRowTopStrip from '../../Components/utils/StickyRowTopStrip';
import ConfirmationModal from '../CommonServices/ConfirmationDialog';


import { BACK_ICON, HOME_ICON } from '../../Services/CommonServices/commonFunctions';
// import { LOGIN_DASHBOARD_URL } from './URL/UIURLS';
import { LOGIN_DASHBOARD_URL } from '../../Components/utils/URL/UIURLS';
import { MdClose } from 'react-icons/md';
import { BsFillPlusCircleFill } from 'react-icons/bs';
import REGTable from '../Tables/RegularTable';



const SchemesItemMaster = ({ props, homeScreen }) => {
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
            Header: () => <div style={{ textAlign: "center" }}>Action</div>,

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
        masterService.getSchemeItemMst().then((res) => {
            setSchemeMasterData(res?.data);
        });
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
        });
        setshowModal(true);
    };

    useEffect(() => {
        getSchemeMst();
        getMaximumSchemeId();
    }, []);

    const onClickSaveData = (values) => {
        let formData = {};
        formData["itemId"] = values?.itemId;
        formData["itemName"] = values?.itemName;
        formData["itemDescription"] = values?.itemDescription;
        formData["itemSlNo"] = values?.itemSlNo;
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
                                <div className="inner-herbpage-service-title-menu m-0">
                                    <h1 className=''>Item Master</h1>
                                </div>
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
                    <StickyRowTopStrip />
                    <Row className="mb-2">
                        <Col xs={12} sm={12} md={12} lg={9} xl={9} xxl={9}>
                        </Col>
                        <Col xs={12} sm={12} md={3} lg={3} xl={3} xxl={3} style={{ textAlign: 'right' }} >
                            <button onClick={() => { onAddClick() }} className='btn btn-warning'>
                                <BsFillPlusCircleFill className='me-2 fs-6' />Add Item
                            </button>
                            {/* <Button size='sm' variant="primary" onClick={() => {
                                onAddClick()
                            }}> <BiPlusCircle />Add Item</Button>&nbsp; */}
                        </Col>
                    </Row>

                    {/* <Row> */}

                    <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12} className="mt-2 daitable">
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
                            <MdClose />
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
export default SchemesItemMaster;