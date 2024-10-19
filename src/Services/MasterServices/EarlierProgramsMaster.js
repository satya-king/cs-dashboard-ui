import { ErrorMessage, Field, Formik } from 'formik';
import React, { useEffect, useState } from 'react';
import { Button, Col, Container, Form, Modal, Row } from "react-bootstrap";
import { BiPlusCircle } from 'react-icons/bi';
import * as Yup from 'yup';
import FormHeader from '../../Components/Header/FormHeader';
import SortTable from '../Tables/SortTable';
import StickyRowTopStrip from '../../Components/utils/StickyRowTopStrip';
import ConfirmationModal from '../CommonServices/ConfirmationDialog';
import { CommonAmountTooltipInCrores, dateFormatStringWithoutTimeStamp, EDIT_ICON, REMOVE_ICON, showNotification } from '../CommonServices/commonFunctions';
import { DatePicker } from 'antd';
import moment from 'moment';
import masterService from '../CommonServices/masterService';

const EarlierProgramsMaster = (props) => {
    const [show, setShow] = useState(false);
    const [showModal, setshowModal] = useState(false);
    const [cancelIndex, setCancelIndex] = useState('')
    const [earlierData, setEarlierData] = useState([])
    const [itemMaxId, setitemMaxId] = useState('')
    const [row, setRow] = useState('')


    const [initialValues, setInitialValues] = useState({
        prgId: itemMaxId,
        startDate: '',
        remarks: '',
        deptRemarks: '',
        efileNo: '',
        reviewStatus: '',
        actionReviewstatus: '',
        conseq: '',
        detailsOfProgram: '',
        operationalCost: '',
        trgtPopulation: '',
        programName: '',
        isEdit: false,
    });
    const columns = [
        {
            id: "S.No",
            Header: () => <div style={{ textAlign: "center" }}>S.No</div>,

            Footer: "",
            accessor: (originalRow, index) => index + 1,
            Cell: ({ cell: { value } }) => (
                <div style={{ textAlign: "center" }}>{value}</div>
            ),
        },
        {
            id: "Name of the Programe",
            Header: () => <div style={{ textAlign: "center" }}>Name of the Programe</div>,

            Footer: "",
            accessor: (originalRow, index) => originalRow,
            Cell: ({ cell: { value } }) => (
                <div style={{ textAlign: "center" }}>{value}</div>
            ),
        },
        {
            id: "Start Date",
            Header: () => <div style={{ textAlign: "center" }}>Start Date</div>,

            Footer: "",
            accessor: (originalRow, index) => dateFormatStringWithoutTimeStamp(originalRow),
            Cell: ({ cell: { value } }) => (
                <div style={{ textAlign: "center" }}>{value}</div>
            ),
        },
        {
            id: "Operational Cost Per Year",
            Header: () => <div style={{ textAlign: "center" }}>Operational Cost Per Year</div>,

            Footer: "",
            accessor: (originalRow, index) => originalRow,
            Cell: ({ cell: { value } }) => (
                <div style={{ textAlign: "center" }}><CommonAmountTooltipInCrores value={parseFloat(value)} /></div>
            ),
        },

        {
            id: "Brief Details of Programme(with e-File No.)",
            Header: () => <div style={{ textAlign: "center" }}>Brief Details of Programme(with e-File No.)</div>,

            Footer: "",
            accessor: (originalRow, index) => originalRow,
            Cell: ({ cell: { value } }) => (
                <div style={{ textAlign: "center" }}>{value}</div>
            ),
        },
        {
            Header: 'e-File No',
            accessor: 'efileNo',
            Cell: ({ value }) => <div style={{ textAlign: 'center' }}>{value === "" ? "-" : value}</div>
        }
        ,
        // {
        //     Header: 'Weather Review is Completed',
        //     accessor: 'status',
        //     Cell: ({ cell: { value } }) => (< div className="">
        //         <b>
        //             {value == 0 ? "Not Started" : value == 1 ? "Work in progress" : value == 9 ? "Completed" : value}
        //         </b>
        //     </div>),
        // },
        {
            Header: 'Review Completed (Select One)',
            Footer: '',
            columns: [
                {
                    id: "A",
                    Header: () => (
                        <div style={{ textAlign: "center", color: 'green', }}>
                            Yes
                        </div>
                    ),
                    // <div style={{ textAlign: "center",color:'green',}}>Yes</div>,
                    Footer: "",
                    accessor: (originalRow, index) => originalRow,
                    Cell: ({ cell: { value } }) => (
                        <div style={{ textAlign: "center" }} >{value}</div>
                    ),
                },
                {
                    id: "B",
                    Header: () => <div style={{ textAlign: "center", color: 'orange' }}>Work In Progress</div>,

                    Footer: "",
                    accessor: (originalRow, index) => originalRow,
                    Cell: ({ cell: { value } }) => (
                        <div style={{ textAlign: "center" }}>{value}</div>
                    ),
                },
                {
                    id: "C",
                    Header: () => <div style={{ textAlign: "center", color: 'red' }}>Not Started</div>,

                    Footer: "",
                    accessor: (originalRow, index) => originalRow,
                    Cell: ({ cell: { value } }) => (
                        <div style={{ textAlign: "center" }}>{value}</div>
                    ),
                },

            ],
        },
        {
            Header: 'Where Review Completed (Select One)',
            Footer: '',
            columns: [
                {
                    id: "D",
                    Header: () => <div style={{ textAlign: "center" }}>Scheme Continued With Same Name</div>,

                    Footer: "",
                    accessor: (originalRow, index) => originalRow,
                    Cell: ({ cell: { value } }) => (
                        <div style={{ textAlign: "center" }}>{value}</div>
                    ),
                },
                {
                    id: "E",
                    Header: () => <div style={{ textAlign: "center" }}>scheme Continued With Change Of Name</div>,

                    Footer: "",
                    accessor: (originalRow, index) => originalRow,
                    Cell: ({ cell: { value } }) => (
                        <div style={{ textAlign: "center" }}>{value}</div>
                    ),
                },
                {
                    id: "F",
                    Header: () => <div style={{ textAlign: "center" }}>Scheme Discontinued</div>,

                    Footer: "",
                    accessor: (originalRow, index) => originalRow,
                    Cell: ({ cell: { value } }) => (
                        <div style={{ textAlign: "center" }}>{value}</div>
                    ),
                },

            ],
        },
        {
            id: "Action",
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
                    <REMOVE_ICON size="20" className="text-danger" onClick={() => {
                        setRow(originalRow)
                        setCancelIndex(index)
                        setShow(true)
                    }} />
                </div>
            ),
            button: true,
        },


    ]
    // const getEarlierData = () => {
    //     masterService.getEarlierMstData().then((res) => {
    //         setEarlierData(res?.data);
    //     });
    // };
    // const getItemId = () => {
    //     masterService.getSchemeMaxId().then((res) => {
    //         setitemMaxId(res?.data);
    //     });
    // };
    useEffect(() => {
        //getEarlierData()
        //getItemId()
    }, []);

    const onClickSaveData = (values) => {
        let formData = { ...values };
        // if (values?.isEdit) {
        //     masterService.updateEarlierMaster(values?.prgId, formData).then((res) => {
        //         if (res?.data?.status === "success") {
        //             showNotification("success", res?.data?.message);
        //             getItemId();
        //             setshowModal(false);
        //         } else {
        //             showNotification("warning", res?.data?.message);
        //         }
        //     });
        // }
        // else {

        //     masterService.saveEarlierMaster(formData).then((res) => {
        //         if (res?.data?.status === "success") {
        //             showNotification("success", res?.data?.message);
        //             getItemId()
        //             setshowModal(false);
        //         } else {
        //             showNotification("warning", res?.data?.message);
        //         }
        //     });
        // }

    };
    const onAddClick = (originalRow) => {
        //getItemId()
        setInitialValues({
            ...initialValues,
            prgId: itemMaxId,
            startDate: '',
            remarks: '',
            deptRemarks: '',
            efileNo: '',
            reviewStatus: '',
            actionReviewstatus: '',
            conseq: '',
            detailsOfProgram: '',
            operationalCost: '',
            trgtPopulation: '',
            programName: '',
            isEdit: true,
        });
        setshowModal(true);
    };

    const onClickEditData = (originalRow) => {
        setInitialValues({
            ...initialValues,
            prgId: originalRow?.prgId,
            startDate: originalRow?.startDate,
            remarks: originalRow?.remarks,
            deptRemarks: originalRow?.deptRemarks,
            efileNo: originalRow?.efileNo,
            reviewStatus: originalRow?.reviewStatus,
            actionReviewstatus: originalRow?.actionReviewstatus,
            conseq: originalRow?.conseq,
            detailsOfProgram: originalRow?.detailsOfProgram,
            operationalCost: originalRow?.operationalCost,
            trgtPopulation: originalRow?.trgtPopulation,
            programName: originalRow?.programName,
            isEdit: true,
        });
        setshowModal(true);
    };

    const onClickDeleteData = () => {
        setShow(false)
        let array = [...earlierData]
        // masterService.DeleteEarlierMaster(row?.prgId).then(res => {
        //     if (res?.data?.status === 'success') {
        //         showNotification("success", res.data.message)
        //         getEarlierData()
        //     }
        //     else {
        //         showNotification("error", res.data.message)
        //     }
        // })
    }

    return (
        <>
            <FormHeader formHeading=""></FormHeader>
            <Container className='outer-page-content-container-big-large-withoutstyle'>
                <Row className='mb-4'>
                    <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12} className="page-titlespacing mb-0 ">
                        <div className="inner-herbpage-service-title-menu m-0">
                            <h1 className=''>Review of Earlier Programs</h1>
                        </div>
                    </Col>
                </Row>
            </Container>
            <Container className="outer-page-content-container-big-large ">
                <StickyRowTopStrip />
                {/* for select boxes */}
                <Row className="m-2  mb-2">
                    <Col xs={12} sm={12} md={4} lg={6} xl={6} xxl={6} style={{ textAlign: 'right' }} >
                    </Col>
                    <Col xs={12} sm={12} md={4} lg={6} xl={6} xxl={6} style={{ textAlign: 'right' }} >
                        <Button size='sm' variant="primary" onClick={() => {
                            onAddClick()
                        }}> <BiPlusCircle />Add </Button>&nbsp;
                    </Col>
                </Row>

                {/* table data */}
                <Row className="mt-2">
                    <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                        <SortTable
                            columns={columns}
                            data={[]}
                            pagination={true}
                            paginationPerPage="10"
                            persistTableHead={true}
                        />
                    </Col>
                </Row>
                {/* Model for onclcik add */}
                <Modal
                    size="xl"
                    aria-labelledby="contained-modal-title-vcenter"
                    centered
                    show={showModal}
                >
                    <Modal.Header>
                        <Modal.Title>
                            {initialValues?.isEdit === true ? "Edit " : "Add "}
                        </Modal.Title>
                    </Modal.Header>
                    <Modal.Body>
                        <Container className='outer-page-content-container-big-large-withoutstyle'>
                            <Formik
                                initialValues={initialValues}
                                enableReinitialize={true}
                                validationSchema={Yup.object().shape({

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
                                                <label class="fw-bold" htmlFor="prgId">
                                                    Program ID:<span className="text-danger">*</span>
                                                </label>
                                                <Field
                                                    type="text"
                                                    name="prgId"
                                                    value={values?.prgId}
                                                    className="form-control"
                                                    // maxLength={10}
                                                    onChange={(e) => {
                                                        handleChange(e);
                                                    }}
                                                    disabled
                                                />
                                                {touched.prgId && errors.prgId && (
                                                    <small className="text-danger form-text">
                                                        {errors.prgId}
                                                    </small>
                                                )}
                                            </Col>
                                            <Col xs={12} sm={12} md={4} lg={4} xl={4} xxl={4} className='m-2'>
                                                <label htmlFor="startDate" className=''>Select Date:<span className="text-danger">*</span></label>
                                                <DatePicker
                                                    name="startDate"
                                                    // dateFormat="dd-MM-yyyy"
                                                    // placeholderText={'Enter Date'}
                                                    // value={values?.startDate}
                                                    // selected={values?.startDate ? new Date(values?.startDate) : values?.startDate}
                                                    //setFieldValue={setFieldValue}
                                                    // minDate={new Date(moment(values?.startDate, "YYYY-MM-DD"))}
                                                    className='form-control'
                                                //maxDate={new Date()}
                                                />
                                                <small className="text-danger form-text"><ErrorMessage name="startDate" /></small>
                                                {touched.startDate && errors.startDate && <small className="text-danger form-text">{errors.startDate}</small>}
                                            </Col>
                                            <Col xs={12} sm={12} md={4} lg={4} xl={4} xxl={4}>
                                                <label class="fw-bold" htmlFor="programName">
                                                    Program Name:<span className="text-danger">*</span>
                                                </label>
                                                <Field
                                                    type="text"
                                                    name="programName"
                                                    value={values?.programName}
                                                    className="form-control"
                                                    // maxLength={10}
                                                    onChange={(e) => {
                                                        handleChange(e);
                                                    }}
                                                />
                                                {touched.programName && errors.programName && (
                                                    <small className="text-danger form-text">
                                                        {errors.programName}
                                                    </small>
                                                )}
                                            </Col>
                                            <Col xs={12} sm={12} md={4} lg={4} xl={4} xxl={4}>
                                                <label class="fw-bold" htmlFor="trgtPopulation">
                                                    Targeted Population:<span className="text-danger">*</span>
                                                </label>
                                                <Field
                                                    type="text"
                                                    name="trgtPopulation"
                                                    value={values?.trgtPopulation}
                                                    className="form-control"
                                                    // maxLength={10}
                                                    onChange={(e) => {
                                                        handleChange(e);
                                                    }}
                                                />
                                                {touched.trgtPopulation && errors.trgtPopulation && (
                                                    <small className="text-danger form-text">
                                                        {errors.trgtPopulation}
                                                    </small>
                                                )}
                                            </Col>
                                            <Col xs={12} sm={12} md={4} lg={4} xl={4} xxl={4}>
                                                <label class="fw-bold" htmlFor="operationalCost">
                                                    Operational Cost:<span className="text-danger">*</span>
                                                </label>
                                                <Field
                                                    type="text"
                                                    name="operationalCost"
                                                    value={values?.operationalCost}
                                                    className="form-control"
                                                    // maxLength={10}
                                                    onChange={(e) => {
                                                        handleChange(e);
                                                    }}
                                                />
                                                {touched.operationalCost && errors.operationalCost && (
                                                    <small className="text-danger form-text">
                                                        {errors.operationalCost}
                                                    </small>
                                                )}
                                            </Col>
                                            <Col xs={12} sm={12} md={4} lg={4} xl={4} xxl={4}>
                                                <label class="fw-bold" htmlFor="detailsOfProgram">
                                                    Details of Program:<span className="text-danger">*</span>
                                                </label>
                                                <Field
                                                    type="text"
                                                    name="detailsOfProgram"
                                                    value={values?.detailsOfProgram}
                                                    className="form-control"
                                                    // maxLength={10}
                                                    onChange={(e) => {
                                                        handleChange(e);
                                                    }}
                                                />
                                                {touched.detailsOfProgram && errors.detailsOfProgram && (
                                                    <small className="text-danger form-text">
                                                        {errors.detailsOfProgram}
                                                    </small>
                                                )}
                                            </Col>
                                            <Col xs={12} sm={12} md={4} lg={4} xl={4} xxl={4}>
                                                <label class="fw-bold" htmlFor="conseq">
                                                    Consequences:<span className="text-danger">*</span>
                                                </label>
                                                <Field
                                                    type="text"
                                                    name="conseq"
                                                    value={values?.conseq}
                                                    className="form-control"
                                                    // maxLength={10}
                                                    onChange={(e) => {
                                                        handleChange(e);
                                                    }}
                                                />
                                                {touched.conseq && errors.conseq && (
                                                    <small className="text-danger form-text">
                                                        {errors.conseq}
                                                    </small>
                                                )}
                                            </Col>
                                            <Col xs={12} sm={12} md={4} lg={4} xl={4} xxl={4}>
                                                <label class="fw-bold" htmlFor='actionReviewstatus'>Weather Action is Completed :<span className="text-danger">*</span></label>
                                                <Field name="actionReviewstatus">
                                                    {({ field, form }) => (
                                                        <Form.Select
                                                            {...field}
                                                            onChange={(e) => {
                                                                setFieldValue("actionReviewstatus", e.target.value)
                                                            }}
                                                        >
                                                            <option value="">--Select--</option>
                                                            <option value="0">Yes</option>
                                                            <option value="1">Work in progress</option>
                                                            <option value="2">Not Started</option>

                                                        </Form.Select>
                                                    )}
                                                </Field>
                                                {touched.actionReviewstatus && errors.actionReviewstatus && <small className="text-danger form-text">{errors.actionReviewstatus}</small>}
                                            </Col>
                                            <Col xs={12} sm={12} md={4} lg={4} xl={4} xxl={4}>
                                                <label class="fw-bold" htmlFor='status'>Review Status :<span className="text-danger">*</span></label>
                                                <Field name="reviewStatus">
                                                    {({ field, form }) => (
                                                        <Form.Select
                                                            {...field}
                                                            onChange={(e) => {
                                                                setFieldValue("status", e.target.value)
                                                            }}
                                                        >
                                                            <option value="">--Select--</option>
                                                            <option value="0">Yes</option>
                                                            <option value="1">Work in progress</option>
                                                            <option value="2">Not Started</option>

                                                        </Form.Select>
                                                    )}
                                                </Field>
                                                {touched.reviewStatus && errors.reviewStatus && <small className="text-danger form-text">{errors.reviewStatus}</small>}
                                            </Col>
                                            <Col xs={12} sm={12} md={4} lg={4} xl={4} xxl={4}>
                                                <label class="fw-bold" htmlFor="efileNo">
                                                    e-File No:<span className="text-danger">*</span>
                                                </label>
                                                <Field
                                                    type="text"
                                                    name="efileNo"
                                                    value={values?.efileNo}
                                                    className="form-control"
                                                    // maxLength={10}
                                                    onChange={(e) => {
                                                        handleChange(e);
                                                    }}
                                                />
                                                {touched.efileNo && errors.efileNo && (
                                                    <small className="text-danger form-text">
                                                        {errors.efileNo}
                                                    </small>
                                                )}
                                            </Col>
                                            <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                                                <label class="fw-bold" htmlFor="deptRemarks">
                                                    Department Remarks:<span className="text-danger">*</span>
                                                </label>
                                                <Form.Control as="textarea" rows={3}
                                                    name="deptRemarks"
                                                    value={values?.deptRemarks}
                                                    className="form-control"
                                                    // maxLength={10}
                                                    onChange={(e) => {
                                                        handleChange(e);
                                                    }}
                                                />
                                                {touched.deptRemarks && errors.deptRemarks && (
                                                    <small className="text-danger form-text">
                                                        {errors.deptRemarks}
                                                    </small>
                                                )}
                                            </Col>
                                            <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                                                <label class="fw-bold" htmlFor="remarks">
                                                    Remarks:<span className="text-danger">*</span>
                                                </label>
                                                <Form.Control as="textarea" rows={3}
                                                    name="remarks"
                                                    value={values?.remarks}
                                                    className="form-control"
                                                    // maxLength={10}
                                                    onChange={(e) => {
                                                        handleChange(e);
                                                    }}
                                                />
                                                {touched.remarks && errors.remarks && (
                                                    <small className="text-danger form-text">
                                                        {errors.remarks}
                                                    </small>
                                                )}
                                            </Col>
                                        </Row>
                                        <Col xs={12} sm={12} md={3} lg={3} xl={3} xxl={3} className="m-3">
                                            <Button type="submit">
                                                {values?.isEdit ? "Update " : "Save "}
                                            </Button>
                                            &nbsp; &nbsp; &nbsp;
                                            <Button
                                                type="button"
                                                variant="warning"
                                                onClick={() => {
                                                    setshowModal(false);
                                                }}
                                            >
                                                Cancel
                                            </Button>
                                        </Col>

                                    </form>
                                )}
                            </Formik>
                        </Container>
                    </Modal.Body>
                </Modal>

            </Container>
            <ConfirmationModal show={show} message="Are you sure want to proceed?" cancel={() => setShow(false)}
                confirm={() => {
                    onClickDeleteData()
                }}
            />

            <Row style={{ marginBottom: '1em' }}></Row>

        </>

    )
}
export default EarlierProgramsMaster;

