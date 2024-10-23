import { Field, Formik } from "formik";
import FormHeader from "../../Components/Header/FormHeader";
import { Button, Col, Container, Modal, Form, Row } from "react-bootstrap";
import StickyRowTopStrip from "../../Components/utils/StickyRowTopStrip";
import { useEffect, useState } from "react";
import masterService from "../CommonServices/masterService";
import { DETAILS_OF_WORK_LENGTH, EDIT_ICON, MORE_DETAILS_OF_WORK_LENGTH, remaininCharacters, REMOVE_ICON, showNotification } from "../CommonServices/commonFunctions";
import { BiPlusCircle } from "react-icons/bi";
import REGTable from "../Tables/RegularTable";
import * as Yup from 'yup';
import ConfirmationModal from "../CommonServices/ConfirmationDialog";

const WhitePapersMst = (props) => {
    const [show, setShow] = useState(false);
    const [showModal, setshowModal] = useState(false);
    const [cancelIndex, setCancelIndex] = useState('')
    const [annexureMstData, setAnnexureMstData] = useState([])
    const [annexureMaxId, setAnnexureMaxId] = useState('')
    const [row, setRow] = useState('')
    const [annexureList, setAnnexureList] = useState([]);
    const [departments, setDepartments] = useState([]);
    const [deptFilters, setDeptFilters] = useState('')
    const [filteredData, setFilteredData] = useState([]);

    const deptCode = localStorage.getItem("deptCode")

    const [initialValues, setInitialValues] = useState({
        csTxnId: annexureMaxId,
        deptId: "",
        annexure: '',
        actionableItem: '',
        refWpPgno: '',
        gistActionTaken: '',
        status: '',
        actionTaken: '',
        remarks: '',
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
            id: "Name of the Annexure",
            Header: () => <div style={{ textAlign: "center" }}>Name of the Annexure</div>,
            Footer: "",
            accessor: (originalRow, index) => originalRow?.annexureName,
            Cell: ({ cell: { value } }) => (
                <div style={{ textAlign: "left" }}>{value}</div>
            ),
        },
        {
            id: "Actionable Item",
            Header: () => <div style={{ textAlign: "center" }}>Actionable Item</div>,
            accessor: row => row?.actionableItem,
            Cell: ({ row, value }) => {
                let temp = ''
                temp = value
                return <div style={{ textAlign: 'left', minWidth: "190px" }}>
                    {/* {JSON.stringify(value?.reduce((i, j) => i?.lenderName + ', ' + j?.lenderName))} */}
                    {value?.split(',').map(item => (<div>{item},</div>))}
                </div>
            }
        },

        {
            Header: 'Reference Page No.',
            accessor: 'refWpPgno',
            Cell: ({ value }) => <div style={{ textAlign: 'center' }}>{value === "" ? "-" : value}</div>
        },
        {
            id: "Gist Action Taken",
            Header: () => <div style={{ textAlign: "center" }}>Gist Action Taken</div>,
            accessor: row => row?.gistActionTaken,
            Cell: ({ row, value }) => {
                let temp = ''
                temp = value
                return <div style={{ textAlign: 'left', minWidth: "190px" }}>
                    {/* {JSON.stringify(value?.reduce((i, j) => i?.lenderName + ', ' + j?.lenderName))} */}
                    {value?.split(',').map(item => (<div>{item},</div>))}
                </div>
            }
        },
        ,
        {
            Header: 'Status',
            accessor: 'status',
            Cell: ({ cell: { value } }) => (< div className="">
                {value == 0 ? "Not Started" : value == 1 ? "Work in progress" : value == 9 ? "Completed" : value}
            </div>),
        },
        {
            id: "Action Taken",
            Header: () => <div style={{ textAlign: "center" }}>Action Taken</div>,
            accessor: row => row?.actionTaken,
            Cell: ({ row, value }) => {
                let temp = ''
                temp = value
                return <div style={{ textAlign: 'left', minWidth: "190px" }}>
                    {/* {JSON.stringify(value?.reduce((i, j) => i?.lenderName + ', ' + j?.lenderName))} */}
                    {value?.split(',').map(item => (<div>{item},</div>))}
                </div>
            }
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
                    {/* <REMOVE_ICON size="20" className="text-danger" onClick={() => {
                        setRow(originalRow)
                        setCancelIndex(index)
                        setShow(true)
                    }} /> */}
                </div>
            ),
            button: true,
        },


    ]

    const getAnexList = () => {
        masterService.getAnnexureListMst().then(res => {
            setAnnexureList(res.data)
        })
    }
    const getAnnexMstData = () => {
        masterService.getAnnexureMasterData().then((res) => {
            setAnnexureMstData(res?.data);
            console.log('getdata', res?.data);

        });
    };
    const getAnnexMaxId = () => {
        masterService.getAnnexureMaxIdMst().then((res) => {
            setAnnexureMaxId(res?.data);
            console.log("annexure list==>", annexureList);

        });
    };
    const getDeptListMaster = () => {
        if (deptCode == 0) {
            masterService.getDeptListMaster().then(res => {
                setDepartments(res.data)
            })
        } else {
            masterService.getDeptListMasterByCode(deptCode).then(res => {
                setDepartments(res.data)
            })
        }
    }
    useEffect(() => {
        getAnnexMstData()
        getAnnexMaxId()
        getAnexList()
        getDeptListMaster()
    }, []);

    const onClickSaveData = (values) => {
       
        let extra = annexureList.filter(x => x.annexid == values?.annexure)[0];
        let formData = { ...values,
            annexureNo: extra.annexid,
            annexureName: extra?.annexname
         };
        console.log('save values', values);
        console.log('annex values', annexureList.filter(x => x.annexid == values?.annexure)[0]);
        
        if (values?.isEdit) {
            masterService.updateAnnexureMaster(values?.csTxnId, formData).then((res) => {
                if (res?.data?.status === "success") {
                    showNotification("success", res?.data?.message);
                    getAnnexMstData();
                    setshowModal(false);
                } else {
                    showNotification("warning", res?.data?.message);
                }
            });
        }
        else {
            masterService.saveAnnexureMaster(formData).then((res) => {
                if (res?.data?.status === "success") {
                    showNotification("success", res?.data?.message);
                    getAnnexMstData()
                    setshowModal(false);
                } else {
                    showNotification("warning", res?.data?.message);
                }
            });
        }

    };
    const onAddClick = (originalRow) => {
        getAnnexMaxId()
        setInitialValues({
            ...initialValues,
            csTxnId: annexureMaxId,
            deptId: "",
            annexure: '',
            actionableItem: '',
            refWpPgno: '',
            gistActionTaken: '',
            status: '',
            actionTaken: '',
            remarks: '',
            isEdit: false,

        });
        setshowModal(true);
    };

    const onClickEditData = (originalRow) => {
        setInitialValues({
            ...initialValues,
            csTxnId: originalRow?.csTxnId,
            deptId: originalRow?.deptId,
            annexure: originalRow?.annexureNo,
            actionableItem: originalRow?.actionableItem,
            refWpPgno: originalRow?.refWpPgno,
            gistActionTaken: originalRow?.gistActionTaken,
            status: originalRow?.status,
            actionTaken: originalRow?.actionTaken,
            remarks: originalRow?.remarks,
            isEdit: true,
        });
        setshowModal(true);
    };

    // const onClickDeleteData = () => {
    //     setShow(false)
    //     let array = [...annexureMstData]
    //     masterService.DeleteAnnexureMaster(row?.csTxnId).then(res => {
    //         if (res?.data?.status === 'success') {
    //             showNotification("success", res.data.message)
    //             getAnnexMstData()
    //         }
    //         else {
    //             showNotification("error", res.data.message)
    //         }
    //     })
    // }

    return (
        <>
            <FormHeader formHeading=""></FormHeader>
            <Container className='outer-page-content-container-big-large-withoutstyle'>
                <Row className='mb-4'>
                    <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12} className="page-titlespacing mb-0 ">
                        <div className="inner-herbpage-service-title-menu m-0">
                            <h1 className=''>White Papers</h1>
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
                        }}> <BiPlusCircle />Add Annexure</Button>&nbsp;
                    </Col>
                </Row>

                {/* table data */}
                <Row className="mt-2">
                    <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                        <REGTable
                            columns={columns}
                            data={annexureMstData}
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
                            {initialValues?.isEdit === true ? "Edit Program " : "Add Program "}
                        </Modal.Title>
                    </Modal.Header>
                    <Modal.Body>
                        <Container className='outer-page-content-container-big-large-withoutstyle'>
                            <Formik
                                initialValues={initialValues}
                                enableReinitialize={true}
                                validationSchema={Yup.object().shape({
                                    //csTxnId: Yup.mixed().required(`ID is mandatory`),
                                    // programeName: Yup.string().required(`Programe Name is mandatory`),
                                    //deptId: Yup.mixed().required(`Department is mandatory`),
                                    //subItemId: Yup.mixed().required(`Sub-Item is mandatory`),
                                    // deptRemarks: Yup.string().required(`Description is mandatory`),
                                    // conseq: Yup.string().required(`Consequence is mandatory`),
                                    //status: Yup.mixed().required(`Status is mandatory`),
                                    // schemeNamedReviewStatus: Yup.mixed().required(`Status is mandatory`),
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
                                                <label class="fw-bold" htmlFor="csTxnId">
                                                    Annexure ID:<span className="text-danger">*</span>
                                                </label>
                                                <Field
                                                    type="text"
                                                    name="csTxnId"
                                                    value={values?.csTxnId}
                                                    className="form-control"
                                                    // maxLength={10}
                                                    onChange={(e) => {
                                                        setFieldValue("csTxnId", e.target.value)
                                                    }}
                                                    disabled
                                                />
                                                {touched.csTxnId && errors.csTxnId && (
                                                    <small className="text-danger form-text">
                                                        {errors.csTxnId}
                                                    </small>
                                                )}
                                            </Col>
                                            <Col xs={12} sm={12} md={4} lg={4} xl={4} xxl={4}>
                                                <label htmlFor="deptCodeCode">Department: <span className="text-danger">*</span></label>
                                                <Field name="deptId">
                                                    {({ field, form }) => (
                                                        <Form.Select
                                                            {...field}
                                                            onChange={(e) => {

                                                                handleChange(e)
                                                            }}
                                                        >
                                                            <option value="">Select</option>
                                                            {departments?.map((option, i) => (
                                                                <option key={i} value={option?.deptId}>{option?.deptId} - {option?.descriptionLong}</option>
                                                            ))}
                                                        </Form.Select>
                                                    )}
                                                </Field>
                                                {touched.deptId && errors.deptId && <small className="text-danger form-text">{errors.deptId}</small>}

                                            </Col>
                                            <Col xs={12} sm={12} md={4} lg={4} xl={4} xxl={4}>
                                                <label htmlFor="annexure">Annexure Name: <span className="text-danger">*</span></label>
                                                <Field name="annexure">
                                                    {({ field, form }) => (
                                                        <Form.Select
                                                            {...field}
                                                            onChange={(e) => {

                                                                handleChange(e)
                                                            }}
                                                        >
                                                            <option value="">--Select--</option>
                                                            {annexureList?.map((option, i) => (
                                                                <option key={i} value={option?.annexid}>{option?.annexid} - {option?.annexname}</option>
                                                            ))}
                                                        </Form.Select>
                                                    )}
                                                </Field>
                                                {touched.annexure && errors.annexure && <small className="text-danger form-text">{errors.annexure}</small>}

                                            </Col>
                                        
                                            <Col xs={12} sm={12} md={4} lg={4} xl={4} xxl={4}>
                                                <label class="fw-bold" htmlFor="refWpPgno">
                                                    Regference page No's:<span className="text-danger">*</span>
                                                </label>
                                                <Field
                                                    type="text"
                                                    name="refWpPgno"
                                                    value={values?.refWpPgno}
                                                    className="form-control"
                                                    // maxLength={10}
                                                    onChange={(e) => {
                                                        handleChange(e);
                                                    }}
                                                />
                                                {touched.refWpPgno && errors.refWpPgno && (
                                                    <small className="text-danger form-text">
                                                        {errors.refWpPgno}
                                                    </small>
                                                )}
                                            </Col>
                                            <Col xs={12} sm={12} md={6} lg={6} xl={6} xxl={6}>
                                                <label class="fw-bold" htmlFor='actionReviewstatus'>Weather Action is Completed :<span className="text-danger">*</span></label>
                                                <Field name="status">
                                                    {({ field, form }) => (
                                                        <Form.Select
                                                            {...field}
                                                            onChange={(e) => {
                                                                setFieldValue("status", e.target.value)
                                                            }}
                                                        >
                                                            <option value="">--Select--</option>
                                                            <option value="0">Not Started</option>
                                                            <option value="1">Work in progress</option>
                                                            <option value="9">Completed</option>

                                                        </Form.Select>
                                                    )}
                                                </Field>
                                                {touched.actionReviewstatus && errors.actionReviewstatus && <small className="text-danger form-text">{errors.actionReviewstatus}</small>}
                                            </Col>

                                            <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                                                <label class="fw-bold" htmlFor="actionableItem">
                                                    Actionable Item:{remaininCharacters(MORE_DETAILS_OF_WORK_LENGTH, values?.actionableItem)}
                                                </label>
                                                <Form.Control as="textarea" rows={3}
                                                    name="actionableItem"
                                                    value={values?.actionableItem}
                                                    className="form-control"
                                                    // maxLength={10}
                                                    onChange={(e) => {
                                                        handleChange(e);
                                                    }}
                                                />
                                                {touched.actionableItem && errors.actionableItem && (
                                                    <small className="text-danger form-text">
                                                        {errors.actionableItem}
                                                    </small>
                                                )}
                                            </Col>
                                            <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                                                <label class="fw-bold" htmlFor="actionTaken">
                                                    Action Taken:{remaininCharacters(MORE_DETAILS_OF_WORK_LENGTH, values?.actionTaken)}
                                                </label>
                                                <Form.Control as="textarea" rows={3}
                                                    name="actionTaken"
                                                    value={values?.actionTaken}
                                                    className="form-control"
                                                    // maxLength={10}
                                                    onChange={(e) => {
                                                        handleChange(e);
                                                    }}
                                                />
                                                {touched.actionTaken && errors.actionTaken && (
                                                    <small className="text-danger form-text">
                                                        {errors.actionTaken}
                                                    </small>
                                                )}
                                            </Col>
                                            <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                                                <label class="fw-bold" htmlFor="gistActionTaken">
                                                    Gist Action Taken:{remaininCharacters(MORE_DETAILS_OF_WORK_LENGTH, values?.gistActionTaken)}
                                                </label>
                                                <Form.Control as="textarea" rows={3}
                                                    name="gistActionTaken"
                                                    value={values?.gistActionTaken}
                                                    className="form-control"
                                                    // maxLength={10}
                                                    onChange={(e) => {
                                                        handleChange(e);
                                                    }}
                                                />
                                                {touched.gistActionTaken && errors.gistActionTaken && (
                                                    <small className="text-danger form-text">
                                                        {errors.gistActionTaken}
                                                    </small>
                                                )}
                                            </Col>
                                            <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                                                <label class="fw-bold" htmlFor="remarks">
                                                    Remarks:{remaininCharacters(DETAILS_OF_WORK_LENGTH, values?.remarks)}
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
                   // onClickDeleteData()
                }}
            />

            <Row style={{ marginBottom: '1em' }}></Row>

        </>

    )
}
export default WhitePapersMst;