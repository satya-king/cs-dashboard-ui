import { Field, Formik } from 'formik';
import React, { useEffect, useState } from 'react';
import { Button, Col, Container, Modal, Row } from "react-bootstrap";
import { BiPlusCircle } from 'react-icons/bi';
import * as Yup from 'yup';
import FormHeader from '../../Components/Header/FormHeader';
import StickyRowTopStrip from '../../Components/utils/StickyRowTopStrip';
import { EDIT_ICON, REMOVE_ICON, isValidNumberWithZero, showNotification } from '../CommonServices/commonFunctions';
import ConfirmationModal from '../CommonServices/ConfirmationDialog';
import masterService from '../CommonServices/masterService';
import REGTable from '../Tables/RegularTable';



const ItemFourWhitePapersMstData = (props) => {
    const [whitePaperMasterData, setWhitePaperMasterData] = useState([]);
    const [show, setShow] = useState(false);
    const [showModal, setshowModal] = useState(false);
    const [row, setRow] = useState('')
    const [whitePaperMaxId, setWhitePaperMaxId] = useState();

    const [initialValues, setInitialValues] = useState({
        whitePaperId: whitePaperMaxId,
        displayOrder: whitePaperMaxId,
        whitePaperName: "",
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
            id: "White Paper Id",
            Header: () => <div style={{ textAlign: "left" }}>White Paper Id</div>,

            Footer: "",
            accessor: (originalRow, index) => originalRow?.whitePaperId,
            Cell: ({ cell: { value } }) => (
                <div style={{ textAlign: "left" }}>{value}</div>
            ),
        },

        {
            id: "White Paper Name",
            Header: () => <div style={{ textAlign: "left" }}>White Paper Name</div>,

            Footer: "",
            accessor: (originalRow, index) => originalRow?.whitePaperName,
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
                        setShow(true)
                    }} />
                </div>
            ),
            button: true,
        },
    ];

    const getwhitePaperMst = () => {
        masterService.getwhitePaperMstData().then((res) => {
            setWhitePaperMasterData(res?.data);
        });
    };
    const getWhitePaperMaxId = () => {
        masterService.getwhitePaperMstMaxId().then((res) => {
            setWhitePaperMaxId(res?.data);
        });
    };
    const onAddClick = (originalRow) => {
        getWhitePaperMaxId();
        setInitialValues({
            ...initialValues,
            whitePaperId: whitePaperMaxId,
            displayOrder: whitePaperMaxId,
            whitePaperName: '',
            orgType: '',
            isEdit: false,
        });
        setshowModal(true);
    };

    useEffect(() => {
        getwhitePaperMst();
        getWhitePaperMaxId();
    }, []);

    const onClickSaveData = (values) => {
        let formData = {};
        formData["whitePaperId"] = values?.whitePaperId;
        formData["displayOrder"] = values?.displayOrder;
        formData["whitePaperName"] = values?.whitePaperName;
        if (values?.isEdit) {
            masterService.UpdatewhitePaperMstMasterData(values?.whitePaperId, formData).then((res) => {
                if (res?.data?.status === "success") {
                    showNotification("success", res?.data?.message);
                    getwhitePaperMst();
                    setshowModal(false);
                } else {
                    showNotification("warning", res?.data?.message);
                }
            });
        }
        else {
            masterService.SavewhitePaperMstMasterData(formData).then((res) => {
                if (res?.data?.status === "success") {
                    showNotification("success", res?.data?.message);
                    getwhitePaperMst();
                    getWhitePaperMaxId();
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
            whitePaperId: originalRow?.whitePaperId,
            displayOrder: originalRow?.displayOrder,
            whitePaperName: originalRow?.whitePaperName,
            isEdit: true,
        });
        setshowModal(true);
    };



    const onClickDeleteData = () => {
        setShow(false)
        masterService.DeletewhitePaperMstMasterData(row?.whitePaperId).then(res => {
            if (res?.data?.status === 'success') {
                showNotification("success", res.data.message)
                getwhitePaperMst()
            }
            else {
                showNotification("error", res.data.message)
            }
        })
    }



    return (
        <>
            <FormHeader formHeading=""></FormHeader>
            <Container fluid className='outer-page-content-container-big-large-withoutstyle'>
                    <Row className='mb-4'>
                        <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12} className="page-titlespacing mb-0 ">
                            <div className="inner-herbpage-service-title-menu m-0">
                                <h1 className=''>White Papers Master</h1>
                            </div>
                        </Col>
                    </Row>
                </Container>
            <Container className="outer-page-content-container-big-large ">
                <StickyRowTopStrip />

                <Row className="m-2  mb-2">
                    <Col xs={12} sm={12} md={6} lg={6} xl={6} xxl={6}>
                        <p style={{ color: 'red' }}><b>Note :</b> Adding new white papers</p>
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
                            data={whitePaperMasterData}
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
                            {initialValues?.isEdit === true ? "Edit White Paper" : "Add White Paper"}
                        </Modal.Title>
                    </Modal.Header>
                    <Modal.Body>
                        <Container>
                            <Formik
                                initialValues={initialValues}
                                enableReinitialize={true}
                                validationSchema={Yup.object().shape({
                                    whitePaperId: Yup.number().nullable().required("Required"),
                                    displayOrder: Yup.string().nullable().required("Required"),
                                    whitePaperName: Yup.string().nullable().required("Required"),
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
                                                <label htmlFor="whitePaperId">
                                                    White Paper Id:<span className="text-danger">*</span>
                                                </label>
                                                <Field
                                                    type="text"
                                                    name="whitePaperId"
                                                    value={values?.whitePaperId}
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
                                                {touched.whitePaperId && errors.whitePaperId && (
                                                    <small className="text-danger form-text">
                                                        {errors.whitePaperId}
                                                    </small>
                                                )}
                                            </Col>
                                            <Col xs={12} sm={12} md={4} lg={4} xl={4} xxl={4}>
                                                <label htmlFor="whitePaperName">
                                                    White Paper Name:<span className="text-danger">*</span>
                                                </label>
                                                <Field
                                                    type="text"
                                                    name="whitePaperName"
                                                    value={values?.whitePaperName}
                                                    className="form-control"
                                                    // maxLength={10}
                                                    onChange={(e) => {
                                                        handleChange(e);
                                                    }}
                                                />
                                                {touched.whitePaperName && errors.whitePaperName && (
                                                    <small className="text-danger form-text">
                                                        {errors.whitePaperName}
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
                                                    onClick={() =>
                                                         {
                                                        setshowModal(false);
                                                    }}
                                                >
                                                    Cancel </Button>
                                               
                                            </Col>
                                        </Row> </form>
                                   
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
                }} />
        
            <Row style={{ marginBottom: '1em' }}
            ></Row>  </>
    )
}
export default ItemFourWhitePapersMstData;
