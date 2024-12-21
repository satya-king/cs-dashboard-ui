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

function CSActivitiesColours() {
    const [showModal, setshowModal] = useState(false);
    const [show, setShow] = useState(false);
    const [colourMasterData, setColourMasterData] = useState([]);
    const [colorMaxId, setColorMaxId] = useState([]);
    const [cancelIndex, setCancelIndex] = useState('')
    const [row, setRow] = useState('')

    const [initialValues, setInitialValues] = useState({
        colourId: colorMaxId,
        displayOrder: colorMaxId,
        colourName: "",
        codeRed: '',
        codeGreen: '',
        codeBlue: '',
        isActive: '',
        isEdit: false,
    });

    const columns = [
        {

            Header: 'S.No', width: "5%",
            accessor: (originalRow, i) => <>  {i + 1}</>,
            Cell: ({ cell: { value } }) => (
                <div style={{ textAlign: "center", }}>
                    <span style={{ alignItems: "center", }}>
                        {value}
                    </span>
                </div>),
        },
        {
            id: "Colour Id",
            width: "7%",
            Header: () => <div style={{ textAlign: "left" }}>Colour Id</div>,

            Footer: "",
            accessor: (originalRow, index) => originalRow?.colourId,
            Cell: ({ cell: { value } }) => (
                <div style={{ textAlign: "left" }}>{value}</div>
            ),
        },
        {
            id: "Colour Name",
            Header: () => <div style={{ textAlign: "left" }}>Colour Name</div>,

            Footer: "",
            accessor: (originalRow, index) => originalRow?.colourName,
            Cell: ({ cell: { value } }) => (
                <div style={{ textAlign: "left" }}>{value}</div>
            ),
        },
        {
            id: "Code Red",
            Header: () => <div style={{ textAlign: "left" }}>Code Red</div>,

            Footer: "",
            accessor: (originalRow, index) => originalRow?.colorCodeRed,
            Cell: ({ cell: { value } }) => (
                <div style={{ textAlign: "left" }}>{value}</div>
            ),
        },
        {
            id: "Code Green",
            Header: () => <div style={{ textAlign: "left" }}>Code Green</div>,

            Footer: "",
            accessor: (originalRow, index) => originalRow?.colorCodeGreen,
            Cell: ({ cell: { value } }) => (
                <div style={{ textAlign: "left" }}>{value}</div>
            ),
        },
        {
            id: "Code Blue",
            Header: () => <div style={{ textAlign: "left" }}>Code Blue</div>,

            Footer: "",
            accessor: (originalRow, index) => originalRow?.colorCodeBlue,
            Cell: ({ cell: { value } }) => (
                <div style={{ textAlign: "left" }}>{value}</div>
            ),
        },
        {
            id: "Dispaly Order",
            Header: () => <div style={{ textAlign: "left" }}>Display Order</div>,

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
    //get Data call
    const getColorMst = () => {
        masterService.getCSColoursMaster().then((res) => {
            setColourMasterData(res?.data);
        });
    };
    const getRoleId = () => {
        masterService.getColoursMaxId().then((res) => {
            setColorMaxId(res?.data);
        });
    };
    //save  & update call
    const onClickSaveData = (values) => {
        let formData = {};
        formData["colourId"] = values?.colourId;
        formData["displayOrder"] = values?.displayOrder;
        formData["colourName"] = values?.colourName;
        formData["codeRed"] = values?.codeRed;
        formData["codeGreen"] = values?.codeGreen;
        formData["codeBlue"] = values?.codeBlue;
        formData['isActive'] = values?.isActive === "true" ? true : false
        if (values?.isEdit) {
            masterService.UpdateCSColoursMaster(values?.colourId, formData,).then((res) => {
                if (res?.data?.status === "success") {
                    showNotification("success", res?.data?.message);
                    getColorMst();
                    setshowModal(false);
                } else {
                    showNotification("warning", res?.data?.message);
                }
            });
        }
        else {
            masterService.SaveCSColoursMaster(formData).then((res) => {
                if (res?.data?.status === "success") {
                    showNotification("success", res?.data?.message);
                    getColorMst();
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
            colourId: colorMaxId,
            displayOrder: colorMaxId,
            colourName: '',
            codeRed: '',
            codeGreen: '',
            codeBlue: '',
            orgType: '',
            isActive: '',
            isEdit: false,
        });
        setshowModal(true);
    };
    const onClickEditData = (originalRow) => {
        setInitialValues({
            ...initialValues,
            colourId: originalRow?.colourId,
            displayOrder: originalRow?.displayOrder,
            colourName: originalRow?.colourName,
            orgType: originalRow?.orgType,
            codeRed: originalRow?.colorCodeRed,
            codeGreen: originalRow?.colorCodeGreen,
            codeBlue: originalRow?.colorCodeBlue,
            isActive: originalRow?.isActive == true ? "true" : "false",
            isEdit: true,
        });
        setshowModal(true);
    };
    const onClickDeleteData = () => {
        setShow(false)
        let array = [...colourMasterData];
        masterService.DeleteCSColoursMaster(row?.colourId).then(res => {
            if (res?.data?.status === 'success') {
                showNotification("success", res.data.message)
                array.splice(cancelIndex, 1);
                setColourMasterData(array)
                getColorMst()
            }
            else {
                showNotification("error", res.data.message)
            }
        })
    }

    useEffect(() => {
        getColorMst();
        getRoleId()
    }, []);
    return (
        <>
            <>
                <FormHeader formHeading=""></FormHeader>
                <Container fluid className='outer-page-content-container-big-large-withoutstyle'>
                    <Row className='mb-4'>
                        <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12} className="page-titlespacing mb-0 ">
                            <div className="inner-herbpage-service-title-menu m-0">
                                <h1 className=''>CS Activities Colours Master </h1>
                            </div>
                        </Col>
                    </Row>
                </Container>
                <Container className="outer-page-content-container-big-large ">
                    <StickyRowTopStrip />

                    <Row className="m-2  mb-2">
                        <Col xs={12} sm={12} md={6} lg={6} xl={6} xxl={6}>
                            <p style={{ color: 'red' }}><b>Note :</b> Adding new Colours</p>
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
                                data={colourMasterData}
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
                                {initialValues?.isEdit === true ? "Edit" : "Add"}
                            </Modal.Title>
                        </Modal.Header>
                        <Modal.Body>
                            <Container>
                                <Formik
                                    initialValues={initialValues}
                                    enableReinitialize={true}
                                    validationSchema={Yup.object().shape({
                                        colourId: Yup.number().nullable().required("Required"),
                                        displayOrder: Yup.string().nullable().required("Required"),
                                        colourName: Yup.string().nullable().required("Required"),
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
                                                        Colour Id:<span className="text-danger">*</span>
                                                    </label>
                                                    <Field
                                                        type="text"
                                                        name="colourId"
                                                        value={values?.colourId}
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
                                                    {touched.colourId && errors.colourId && (
                                                        <small className="text-danger form-text">
                                                            {errors.colourId}
                                                        </small>
                                                    )}
                                                </Col>
                                                <Col xs={12} sm={12} md={4} lg={4} xl={4} xxl={4}>
                                                    <label htmlFor="colourName">
                                                        Colour Name:<span className="text-danger">*</span>
                                                    </label>
                                                    <Field
                                                        type="text"
                                                        name="colourName"
                                                        value={values?.colourName}
                                                        className="form-control"
                                                        // maxLength={10}
                                                        onChange={(e) => {
                                                            handleChange(e);
                                                            // setFieldValue("colourName", e.target.value)
                                                        }}
                                                    />
                                                    {touched.colourName && errors.colourName && (
                                                        <small className="text-danger form-text">
                                                            {errors.colourName}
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

                                            </Row>
                                            <Row className='m-3'>
                                                <Col xs={12} sm={12} md={4} lg={4} xl={4} xxl={4}>
                                                    <label htmlFor="venueName">
                                                        Code Red:<span className="text-danger">*</span>
                                                    </label>
                                                    <Field
                                                        type="text"
                                                        name="codeRed"
                                                        value={values?.codeRed}
                                                        className="form-control"
                                                        maxLength={5}
                                                        onChange={(e) => {
                                                            if (isValidNumberWithZero(e.target.value)) {
                                                                handleChange(e)
                                                            }
                                                        }}
                                                    />
                                                    {touched.codeRed && errors.codeRed && (
                                                        <small className="text-danger form-text">
                                                            {errors.codeRed}
                                                        </small>
                                                    )}
                                                </Col>
                                                <Col xs={12} sm={12} md={4} lg={4} xl={4} xxl={4}>
                                                    <label htmlFor="venueName">
                                                        Code Green:<span className="text-danger">*</span>
                                                    </label>
                                                    <Field
                                                        type="text"
                                                        name="codeGreen"
                                                        value={values?.codeGreen}
                                                        maxLength={5}
                                                        className="form-control"
                                                        onChange={(e) => {
                                                            if (isValidNumberWithZero(e.target.value)) {
                                                                handleChange(e)
                                                            }
                                                        }}
                                                    />
                                                    {touched.codeGreen && errors.codeGreen && (
                                                        <small className="text-danger form-text">
                                                            {errors.codeGreen}
                                                        </small>
                                                    )}
                                                </Col>
                                                <Col xs={12} sm={12} md={4} lg={4} xl={4} xxl={4}>
                                                    <label htmlFor="venueName">
                                                        Code Blue:<span className="text-danger">*</span>
                                                    </label>
                                                    <Field
                                                        type="text"
                                                        name="codeBlue"
                                                        value={values?.codeBlue}
                                                        className="form-control"
                                                        maxLength={5}
                                                        onChange={(e) => {
                                                            if (isValidNumberWithZero(e.target.value)) {
                                                                handleChange(e)
                                                            }
                                                        }}
                                                    />
                                                    {touched.codeBlue && errors.codeBlue && (
                                                        <small className="text-danger form-text">
                                                            {errors.codeBlue}
                                                        </small>
                                                    )}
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

                                            <Row>
                                                <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                                                    <div
                                                        style={{
                                                            minHeight: "8px",
                                                            background: `rgb(${values?.codeRed}, ${values?.codeGreen}, ${values?.codeBlue})`,
                                                        }}
                                                    >
                                                    </div>
                                                </Col>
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
        </>
    )
}

export default CSActivitiesColours