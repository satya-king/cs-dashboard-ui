import React, { useEffect, useState } from 'react'
import { EDIT_ICON, isValidNumberWithZero, REMOVE_ICON, showNotification } from '../CommonServices/commonFunctions';
import masterService from '../CommonServices/masterService';
import REGTable from '../Tables/RegularTable';
import { BiPlusCircle } from 'react-icons/bi';
import FormHeader from '../../Components/Header/FormHeader';
import { Button, Col, Container, Modal, Row } from 'react-bootstrap';
import StickyRowTopStrip from '../../Components/utils/StickyRowTopStrip';
import * as Yup from 'yup';
import { Field, Formik } from 'formik';
import ConfirmationModal from '../CommonServices/ConfirmationDialog';

function CSActivtiesVenues() {
    const [showModal, setshowModal] = useState(false);
    const [show, setShow] = useState(false);
    const [activityMasterData, setActivityMasterData] = useState([]);
    const [activityMaxId, setActivityMaxId] = useState([]);
    const [cancelIndex, setCancelIndex] = useState('')
    const [row, setRow] = useState('')

    const [initialValues, setInitialValues] = useState({
        venueId: activityMaxId,
        displayOrder: activityMaxId,
        venueName: "",
        isActive: '',
        isEdit: false,
    });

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
        {
            id: "Venue Id",
            Header: () => <div style={{ textAlign: "left" }}>Venue Id</div>,

            Footer: "",
            accessor: (originalRow, index) => originalRow?.venueId,
            Cell: ({ cell: { value } }) => (
                <div style={{ textAlign: "left" }}>{value}</div>
            ),
        },
        {
            id: "Venue Name",
            Header: () => <div style={{ textAlign: "left" }}>venue Name</div>,

            Footer: "",
            accessor: (originalRow, index) => originalRow?.venueName,
            Cell: ({ cell: { value } }) => (
                <div style={{ textAlign: "left" }}>{value}</div>
            ),
        },
        {
            id: "Dispaly Order",
            Header: () => <div style={{ textAlign: "left" }}>Dispaly Order</div>,

            Footer: "",
            accessor: (originalRow, index) => originalRow?.displayOrder,
            Cell: ({ cell: { value } }) => (
                <div style={{ textAlign: "left", }}>{value}</div>
            ),
        },


        {
            id: "Action",
            Header: () => <div style={{ textAlign: "left" }}>Action</div>,

            accessor: (originalRow, index) => (
                <div style={{ textAlign: "left" }}>
                    <EDIT_ICON
                        size="20"
                        className="text-primary"
                        onClick={() => {
                            onClickEditData(originalRow);
                        }}
                    />
                    <REMOVE_ICON size="20" className="text-danger" onClick={() => {
                        setRow(originalRow)
                        setCancelIndex(index)
                        setShow(true)
                    }} />
                </div>
            ),
            button: true,
        },
    ];
    //get Data call
    const getCSActvitiesMst = () => {
        masterService.getCSActvitiesMaster().then((res) => {
            setActivityMasterData(res?.data);
        });
    };
    const getRoleId = () => {
        masterService.getCSMaxId().then((res) => {
            setActivityMaxId(res?.data);
        });
    };
    //save  & update call
    const onClickSaveData = (values) => {
        let formData = {};
        formData["venueId"] = values?.venueId;
        formData["displayOrder"] = values?.displayOrder;
        formData["venueName"] = values?.venueName;
        formData["orgType"] = values?.orgType;
        formData['isActive'] = values?.isActive === "true" ? true : false
        if (values?.isEdit) {
            masterService.UpdateCSACtivityMaster(values?.venueId, formData,).then((res) => {
                if (res?.data?.status === "success") {
                    showNotification("success", res?.data?.message);
                    getCSActvitiesMst();
                    setshowModal(false);
                } else {
                    showNotification("warning", res?.data?.message);
                }
            });
        }
        else {
            masterService.SaveCSACtivityMaster(formData).then((res) => {
                if (res?.data?.status === "success") {
                    showNotification("success", res?.data?.message);
                    getCSActvitiesMst();
                    getRoleId();
                    setshowModal(false);
                } else {
                    showNotification("warning", res?.data?.message);
                }
            });
        }
    };
    const onAddClick = (originalRow) => {
        getRoleId();
        setInitialValues({
            ...initialValues,
            venueId: activityMaxId,
            displayOrder: activityMaxId,
            venueName: '',
            orgType: '',
            isActive: '',
            isEdit: false,
        });
        setshowModal(true);
    };
    const onClickEditData = (originalRow) => {
        setInitialValues({
            ...initialValues,
            venueId: originalRow?.venueId,
            displayOrder: originalRow?.displayOrder,
            venueName: originalRow?.venueName,
            orgType: originalRow?.orgType,
            isActive: originalRow?.isActive == true ? "true" : "false",
            isEdit: true,
        });
        setshowModal(true);
    };
    const onClickDeleteData = () => {
        setShow(false)
        let array = [...activityMasterData];
        masterService.DeleteCSACtivityMaster(row?.venueId).then(res => {
            if (res?.data?.status === 'success') {
                showNotification("success", res.data.message)
                array.splice(cancelIndex, 1);
                setActivityMasterData(array)
                getCSActvitiesMst()
            }
            else {
                showNotification("error", res.data.message)
            }
        })
    }

    useEffect(() => {
        getCSActvitiesMst();
        getRoleId()
    }, []);
    return (

        <>
            <FormHeader formHeading=""></FormHeader>
            <Container fluid className='outer-page-content-container-big-large-withoutstyle'>
                <Row className='mb-4'>
                    <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12} className="page-titlespacing mb-0 ">
                        <div className="inner-herbpage-service-title-menu m-0">
                            <h1 className=''>CS Activities Venues Master </h1>
                        </div>
                    </Col>
                </Row>
            </Container>
            <Container className="outer-page-content-container-big-large ">
                <StickyRowTopStrip />

                <Row className="m-2  mb-2">
                    <Col xs={12} sm={12} md={6} lg={6} xl={6} xxl={6}>
                        <p style={{ color: 'red' }}><b>Note :</b> Adding new Venues</p>
                    </Col>
                    <Col xs={12} sm={12} md={4} lg={6} xl={6} xxl={6} style={{ textAlign: 'right' }} >
                        <Button size='sm' variant="primary" onClick={() => {
                            onAddClick()
                        }}> <BiPlusCircle />Add </Button>&nbsp;
                    </Col>
                </Row>
                <Row className="mt-2">

                    <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                        <REGTable
                            columns={columns}
                            data={activityMasterData}
                            pagination={true}
                            paginationPerPage="10"
                            persistTableHead={true}
                        />
                    </Col>
                </Row>
                <Modal
                    size="xl"
                    aria-labelledby="contained-modal-title-vcenter"
                    centered
                    show={showModal}
                >
                    <Modal.Header>
                        <Modal.Title>
                            {initialValues?.isEdit === true ? "Edit Venue" : "Add Venue"}
                        </Modal.Title>
                    </Modal.Header>
                    <Modal.Body>
                        <Container>
                            <Formik
                                initialValues={initialValues}
                                enableReinitialize={true}
                                validationSchema={Yup.object().shape({
                                    venueId: Yup.number().nullable().required("Required"),
                                    displayOrder: Yup.string().nullable().required("Required"),
                                    venueName: Yup.string().nullable().required("Required"),
                                    isActive: Yup.string().nullable().required("Required"),
                                })}
                                onSubmit={(values, { resetForm }) => {
                                    onClickSaveData(values)
                                }}
                            >
                                {({
                                    errors,
                                    handleSubmit,
                                    touched,
                                    values,
                                    setFieldValue,
                                    handleChange,
                                    setValues,
                                }) => (
                                    <form noValidate onSubmit={handleSubmit}>
                                        <Row className="m-3">
                                            <Col xs={12} sm={12} md={4} lg={4} xl={4} xxl={4}>
                                                <label htmlFor="venueId">
                                                    Venue Id:<span className="text-danger">*</span>
                                                </label>
                                                <Field
                                                    type="text"
                                                    name="venueId"
                                                    value={values?.venueId}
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
                                                {touched.venueId && errors.venueId && (
                                                    <small className="text-danger form-text">
                                                        {errors.venueId}
                                                    </small>
                                                )}
                                            </Col>
                                            <Col xs={12} sm={12} md={4} lg={4} xl={4} xxl={4}>
                                                <label htmlFor="venueName">
                                                    Venue Name:<span className="text-danger">*</span>
                                                </label>
                                                <Field
                                                    type="text"
                                                    name="venueName"
                                                    value={values?.venueName}
                                                    className="form-control"
                                                    // maxLength={10}
                                                    onChange={(e) => {
                                                        handleChange(e);
                                                        // setFieldValue("venueName", e.target.value)
                                                    }}
                                                />
                                                {touched.venueName && errors.venueName && (
                                                    <small className="text-danger form-text">
                                                        {errors.venueName}
                                                    </small>
                                                )}
                                            </Col>
                                            <Col xs={12} sm={12} md={4} lg={4} xl={4} xxl={4}>
                                                <label htmlFor="displayOrder">
                                                    Display order:<span className="text-danger">*</span>
                                                </label>
                                                <Field
                                                    type="text"
                                                    name="displayOrder"
                                                    value={values?.displayOrder}
                                                    className="form-control"
                                                    maxLength={5}
                                                    onChange={(e) => {
                                                        if (isValidNumberWithZero(e.target.value)) {
                                                            handleChange(e)
                                                        }
                                                    }}
                                                />
                                                {touched.displayOrder && errors.displayOrder && (
                                                    <small className="text-danger form-text">
                                                        {errors.displayOrder}
                                                    </small>
                                                )}
                                            </Col>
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

                                        <Row className="m-3">
                                            <Col xs={12} sm={12}
                                                md={3} lg={3} xl={3} xxl={3} className="m-3">
                                                <Button type="submit">
                                                    {values?.isEdit ? "Update " :
                                                        "Save "}
                                                </Button>
                                                &nbsp; &nbsp; &nbsp;
                                                <Button
                                                    type="button"
                                                    variant="warning"
                                                    onClick={() => {
                                                        setshowModal(false);
                                                    }}
                                                >
                                                    Cancel </Button>

                                            </Col>
                                        </Row>
                                    </form>

                                )}
                            </Formik>
                        </Container>
                    </Modal.Body> </Modal>
            </Container>
            <ConfirmationModal show={show}
                message="Are you sure want to proceed?"
                cancel={() => setShow(false)}
                confirm={() => {
                    onClickDeleteData()
                }}
            />

            <Row style={{ marginBottom: '1em' }}></Row>
        </>
    )
}

export default CSActivtiesVenues