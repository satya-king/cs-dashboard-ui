import React, { useEffect, useState } from 'react'
import masterService from '../CommonServices/masterService';
import FormHeader from '../../Components/Header/FormHeader';
import { Button, Col, Container, Form, Modal, OverlayTrigger, Row, Tooltip } from 'react-bootstrap';
import StickyRowTopStrip from '../../Components/utils/StickyRowTopStrip';
import { BsFillPlusCircleFill } from 'react-icons/bs';
import REGTable from '../Tables/RegularTable';
import { changeDateFormatForUpdatedOn, dateFormatStringWithoutTimeStamp, DELETE_ICON, DeleteConfirmationPopupWithIcon, DETAILS_OF_WORK_LENGTH, EDIT_ICON, MORE_DETAILS_OF_WORK_LENGTH, remaininCharacters, REMOVE_ICON, showNotification, VIEW_ICON } from '../CommonServices/commonFunctions';
import { Field, Formik } from 'formik';
import * as Yup from 'yup';
import ConfirmationModal from '../CommonServices/ConfirmationDialog';
import { MdClose } from 'react-icons/md';
import { FiFilter } from 'react-icons/fi';

function ItemFivePostsVisitsOfHcm({ isHistoryModal, historyDeptCode, fromDate, toDate }) {
    const [filters, setFilters] = useState([]);
    const [task, setTask] = useState('all');

    const [departments, setDepartments] = useState([]);
    const [dept, setDept] = useState('all');
    const [statusVar, setStatusVar] = useState('all');
    const [deptFilters, setDeptFilters] = useState([]);
    const [stateFilters, setstateFilters] = useState([]);
    const [filteredData, setFilteredData] = useState([]);

    const [itemFiveData, setItemFiveData] = useState([]);
    const [itemFiveMaxId, setItemFiveMaxId] = useState([]);
    const [row, setRow] = useState('')
    const [cancelIndex, setCancelIndex] = useState('')

    const [show, setShow] = useState(false);
    const [showModal, setshowModal] = useState(false);
    const [updateHistoryModal, setUpdateHistoryModal] = useState(false);
    const [updateHistoryData, setUpdateHistoryData] = useState([]);
    const [modalHeading, setModalHeading] = useState('');
    const getUpdatedHistoryDetails = (csTxnId, heading) => {
        masterService.getUpdatedHistoryDetails(csTxnId, 5).then(res => {
            setUpdateHistoryData(res?.data)
            setModalHeading(heading)
        })
    }

    const updateHistoryColumns = [
        {
            id: "S.No",
            Header: () => <div
                style={{ textAlign: "center" }}>S.No</div>,
            Footer: "",
            accessor: (originalRow, index) => index + 1,
            Cell: ({ cell: { value } }) => (
                <div style={{
                    textAlign: "center"
                }}>
                    {value}</div>
            ),
        },
        {
            Header: 'Updated On',
            accessor: originalRow => dateFormatStringWithoutTimeStamp(originalRow?.deletedOn) || "-",
            Cell: ({ cell: { value } }) => (
                < div className="text-center">{value}</div>),
        }, {
            Header: 'Status of the Action Taken',
            accessor: 'actionTaken',
            width: 180,
            Cell: ({ cell: { value } }) => {
                const words = value ? value?.split(' ') :
                    [];
                const shortDescription = words?.slice(0, 2).join(' ');
                const displayDescription = words?.length > 3 ? `${shortDescription}...` :
                    shortDescription;
                return (
                    <OverlayTrigger
                        placement="right"
                        width='10rem'
                        overlay={
                            <Tooltip
                                id={`tooltip-${value}`}>
                                {value}
                            </Tooltip>
                        }
                    >
                        <div
                            className="d-flex align-items-center">
                            {displayDescription || '-'}
                        </div>
                    </OverlayTrigger>
                );
            },
        },
        {
            Header: 'Remarks',
            accessor: 'remarks',
            width: 180,
            Cell: ({ cell: { value } }) => {
                const words = value ? value?.split(' ') : [];
                const shortDescription = words?.slice(0, 2).join(' ');
                const displayDescription = words?.length > 3 ? `${shortDescription}...` : shortDescription;
                return (
                    <OverlayTrigger
                        placement="right"
                        width='10rem'
                        overlay={
                            <Tooltip id={`tooltip-${value}`}>
                                {value}
                            </Tooltip>
                        }
                    >
                        <div className="d-flex align-items-center">
                            {displayDescription || '-'}
                        </div>
                    </OverlayTrigger>
                );
            },
        },
        {
            Header: "Whether Action is Completed", accessor: 'status',
            Cell: ({ cell: { value } }) => (
                < div className="">
                    <b>
                        {value == 0 ? "Not Started" :
                            value == 1 ? "Work in progress" : value == 9 ? "Completed" : value}
                    </b>
                </div>),
        },
    ];

    const deptCode = localStorage.getItem("deptCode")
    const isDeptUser = deptCode == 0
    const [hiddenColumns, setHiddenColumns] = useState(isDeptUser ? [] : ["Delete"])

    const columns = [
        {
            id: "S.No",
            width: "5%",
            Header: () => <div style={{ textAlign: "center" }}>S.No</div>,

            Footer: "",
            accessor: (originalRow, index) => index + 1,
            Cell: ({ cell: { value } }) => (
                <div style={{ textAlign: "center" }}>{value}</div>
            ),
        },
        {
            Header: 'Item',
            width: "5%",
            accessor: 'itemId'
        },


        {
            id: "Actionable Item",
            width: "20%",
            Header: () => <div style={{ textAlign: "center" }}>Actionable Item</div>,

            Footer: "",
            accessor: (originalRow, index) => (originalRow?.actionableItem),
            Cell: ({ cell: { value } }) => (
                <div style={{ textAlign: "left" }}>{value}</div>
            ),
        },
        {
            id: "Letter reference Date",
            width: "15%",
            Header: () => <div style={{ textAlign: "center" }}>Letter reference Date</div>,

            Footer: "",
            accessor: (originalRow, index) => (originalRow?.dateLtrRef),
            Cell: ({ cell: { value } }) => (
                <div style={{ textAlign: "left" }}>{value}</div>
            ),
        },

        {
            id: "GOI Dept",
            width: "10%",
            Header: () => <div style={{
                textAlign: "center"
            }}>GOI Dept</div>,

            Footer: "",
            accessor: (originalRow, index) => (originalRow?.goiDept),
            Cell: ({ cell: { value } }) => (
                <div style={{ textAlign: "left" }}>
                    {value}
                </div>),

        },

        {
            Header: 'Status Note',
            width: "15%",
            accessor: 'statusNote',
            Cell: ({ cell: { value } }) => {
                const words = value ? value?.split(' ') : [];

                const shortDescription = words?.slice(0, 4).join(' ');
                const displayDescription = words?.length > 3 ? `${shortDescription}...` : shortDescription;

                return (
                    <OverlayTrigger
                        placement="right"

                        width='10rem'
                        overlay={
                            <Tooltip
                                id={`tooltip-${value}`
                                }>
                                {value} </Tooltip>

                        }
                    >
                        <div
                            className="d-flex align-items-center">
                            {displayDescription || '-'}  </div>

                    </OverlayTrigger>
                );
            },


        },
        {
            Header: 'Remarks',
            accessor: 'remarks',
            width: "10%",
            Cell: ({ cell: { value } }) => {
                const words = value ? value?.split(' ') : [];
                const shortDescription = words?.slice(0, 2).join(' ');

                const displayDescription = words?.length > 3 ? `${shortDescription}...` :
                    shortDescription;

                return (
                    <OverlayTrigger

                        placement="right"
                        width='10rem'
                        overlay={
                            <Tooltip id={`tooltip-${value}`}>
                                {value}
                            </Tooltip>}

                    >
                        <div className="d-flex align-items-center">
                            {displayDescription ||
                                '-'}
                        </div>
                    </OverlayTrigger>
                );
            },


        },
        {
            Header: 'Status',
            width: "10%",
            accessor: 'status',
            Cell: ({ cell: { value } }) => (
                < div className="">
                    {value == 0 ? "Not Started" : value == 1 ?
                        "Work in progress" : value == 9 ? "Completed" : value}
                </div>),
        },
        {
            Header: 'Last Update On',
            accessor: 'updatedOn',
            Cell: ({ cell: { value } }) => (< div className="">
                {changeDateFormatForUpdatedOn(value)}
            </div>),
        },
        {
            id: "View",
            width: "5%",
            Header: () => <div style={
                { textAlign: "center" }}>View</div>,

            accessor: (originalRow, index) => (
                <div style={{ textAlign: "center" }
                }>
                    <VIEW_ICON
                        size="20"
                        className="text-primary"
                        onClick={() => {
                            getUpdatedHistoryDetails(originalRow?.csTxnId,
                                originalRow?.actionableItem

                            )
                            setUpdateHistoryModal(true);
                        }}

                    />
                </div>
            ),
            button: true,
        },
        ...(
            isHistoryModal ? [] : [
                {
                    id: "Edit",
                    width: "5%",
                    Header: () => <div style={
                        { textAlign: "center" }}>Edit</div>,

                    accessor: (originalRow, index) => (
                        <div style={{ textAlign: "center" }
                        }>
                            <EDIT_ICON
                                size="20"
                                className="text-success" onClick={() => {
                                    onClickEditData(originalRow);
                                }
                                }
                            />


                        </div>
                    ),
                    button: true,
                },
                {
                    id: "Delete",
                    width: "5%",
                    Header: () => <div style={
                        { textAlign: "center" }}>Delete</div>,

                    accessor: (originalRow, index) => (
                        <div style={{ textAlign: "center" }
                        }>
                            <DeleteConfirmationPopupWithIcon component={<>
                                <DELETE_ICON size="20"
                                    className="text-danger" /></>}
                                confirm={() => {
                                    onClickDeleteData(originalRow?.csTxnId)
                                }} />

                        </div>
                    ),
                    button: true,
                },
            ]
        )
    ];
    const [initialValues, setInitialValues] = useState(
        {
            csTxnId: itemFiveMaxId,
            deptId: '',
            dateLtrRef: '',
            status: '',
            statusNote: '',
            actionableItem: '',
            remarks: '',
            isEdit: false,

        })

    const getSchemeItems = () => {
        masterService.getPdfSchemeItems().then(res => {
            setFilters(res.data)

        })
    }
    const getDeptListMaster = () => {
        if (deptCode == 0) {
            masterService.getDeptListMaster().then(res => {
                setDepartments(res.data)
            }
            )
        } else {
            masterService.getDeptListMasterByCode(deptCode).then(res => {
                setDepartments(res.data)
            })
            // masterService.getSchemeMasterByCode(deptCode).then((res) => {
            //     setRoleMasterData(res?.data);
            //     setFilteredData(res?.data)
            //     getFilters(res?.data)
            // });
        }
    }

    const getFilters = (data) => {
        let departmentFilters = [];
        data.map(x => {
            if (!departmentFilters.includes(x?.deptId))
                departmentFilters.push(x?.deptId)
        }
        )

        setDeptFilters(departmentFilters)
        let statusFilters = [];
        data.map(x => {
            if (!statusFilters.includes(x?.status))
                statusFilters.push(x?.status)
        }
        )
        setstateFilters(statusFilters)
    }





    const sortData = (dept, stak) => {
        if (dept == 'all' && stak == 'all') {
            setFilteredData(itemFiveData)
        }
        else if (dept == 'all') {
            setFilteredData(itemFiveData?.filter(x => x.status == stak))
        }
        else if (stak == 'all') {
            setFilteredData(itemFiveData?.filter(x => x.deptId == dept))
        } else {
            setFilteredData(itemFiveData?.filter(x => x.deptId == dept).filter(x => x.status == stak))
        }
    }


    const sortDataLoaded = (dept, data) => {
        if (dept == 'all') {
            setFilteredData(data)
        } else {
            setFilteredData(data?.filter(x => x.deptId == dept))
        }
    }



    const getItemFiveData = () => {
        if (isHistoryModal) {
            masterService.getItemChangeHistory('5', historyDeptCode, fromDate, toDate).then(res => {
                setItemFiveData(res?.data);
                console.log('getFIVEdata', res?.data);
                getFilters(res?.data)
                if (deptCode == 0)
                    sortDataLoaded(dept, res?.data)
                else
                    sortDataLoaded(deptCode, res?.data)
            })
        } else {
            masterService.getItemFiveMstData().then((res) => {
                setItemFiveData(res?.data);
                console.log('getFIVEdata', res?.data);
                getFilters(res?.data)
                if (deptCode == 0)
                    sortDataLoaded(dept, res?.data)
                else
                    sortDataLoaded(deptCode, res?.data)
            });
        }

    };

    const getItemFiveMaxIdId = () => {
        masterService.getItemFiveMaxIdMst().then((res) => {
            setItemFiveMaxId(res?.data);
        }
        );
    };

    const onAddClick = (originalRow) => {
        getItemFiveMaxIdId()
        setInitialValues({
            ...initialValues,
            csTxnId: itemFiveMaxId,
            deptId: '',
            dateLtrRef: '',
            status: '',
            statusNote: '',
            actionableItem: '',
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
            dateLtrRef: originalRow?.dateLtrRef,
            status: originalRow?.status,
            statusNote: originalRow?.statusNote,
            actionableItem: originalRow?.actionableItem,
            remarks: originalRow?.remarks,
            isEdit: true,
        });
        setshowModal(true);
    };
    const onClickDeleteData = (csTxnId) => {
        setShow(false)
        masterService.DeleteItemFiveMaster(csTxnId).then(res => {
            if (res?.data?.status === 'success') {
                showNotification("success", res.data.message)
                getItemFiveData()
            }
            else {
                showNotification("error", res.data.message)
            }
        })
    }

    const onClickSaveData = (values) => {
        let formData = { ...values };
        console.log('save values', values);
        if (values?.isEdit) {
            masterService.updateItemFiveMaster(values?.csTxnId, formData).then((res) => {
                if (res?.data?.status === "success") {
                    showNotification("success", res?.data?.message);
                    getItemFiveData();
                    setshowModal(false);
                } else {
                    showNotification("warning", res?.data?.message);
                }
            });
        }
        else {
            masterService.savItemFiveMaster(formData).then((res) => {
                if (res?.data?.status === "success") {
                    showNotification("success", res?.data?.message);
                    getItemFiveData()
                    setshowModal(false);
                } else {
                    showNotification("warning", res?.data?.message);
                }
            });
        }

    };
    useEffect(() => {
        getSchemeItems();
        getDeptListMaster();
        getItemFiveData()
        getItemFiveMaxIdId()
    }, []);

    return (
        <>
            {
                isHistoryModal ? <>

                </> : <>
                    <FormHeader />
                    <Container fluid className='outer-page-content-container-big-large-withoutstyle'>
                        <Row className='mb-4'>
                            <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12} className="page-titlespacing mb-0 ">
                                <div className="inner-herbpage-service-title-menu m-0">
                                    <h1>Posts Visits Of HCM</h1>
                                </div>
                            </Col>
                        </Row>
                    </Container>
                </>
            }


            <Container className={isHistoryModal ? "" : "outer-page-content-container-big-large "}>
                {
                    isHistoryModal ? <>

                    </> : <>
                        <StickyRowTopStrip />
                    </>
                }


                <Row className="mb-3">
                    <Col xs={12} sm={12} md={4} lg={4} xl={4} xxl={4}>
                        <label class="fw-bold" htmlFor="filter2"> Department: </label>
                        <select
                            className="form-control"
                            name='filter2'
                            onChange={e => {
                                sortData(e.target.value, statusVar)
                                setDept(e.target.value);
                                setStatusVar('all')
                            }}
                            disabled={departments.length == 1}
                        >
                            {/* {departments.length == 1 ? <></> : <><option value='all'>ALL</option></>}
                            {
                                departments
                                    // .filter(x => deptFilters.includes(x?.deptId))
                                    .map(x => <>
                                        <option value={x?.deptId}>{x?.descriptionLong}</option>
                                    </>)
                            } */}
                            {departments.length == 1 ? <><option value='all'>{departments.filter(x => x?.deptId == deptCode)[0]?.descriptionLong}</option></> : <><option value='all'>ALL</option></>}
                            {
                                departments.filter(x => deptFilters.includes(x?.deptId)).map(x => <>
                                    <option value={x?.deptId}>{x?.descriptionLong} </option>
                                </>)
                            }
                        </select>
                    </Col>
                    {/* <Col xs={12} sm={12} md={3} lg={3} xl={3} xxl={3}>
                        <label class="fw-bold" htmlFor="filter2"> Status: </label>
                        <select
                            className="form-control"
                            name='filter3'
                            onChange={e => {
                                sortData(dept, e.target.value)
                                setStatusVar(e.target.value)
                                console.log('change data', e.target.value);

                            }}

                        >
                            <option value='all'>ALL</option>
                            {
                                itemFiveData.filter(x => stateFilters.includes(x?.status)).map(x => <>
                                    <option value={x?.status}>{ x?.status == 0 ? "Not Started" : x?.status == 1 ?
                                        "Work in progress" : x?.status == 9 ? "Completed" :"-"}</option>

                                </>)
                            }
                        </select>
                    </Col> */}
                    <Col xs={12} sm={12} md={12} lg={2} xl={2} xxl={2}> </Col>
                    <Col xxs={12} sm={12} md={6} lg={6} xl={6} xxl={6} className='mt-4 d-flex justify-content-end'>
                        <label className='mt-2 fw-6'><FiFilter size={18} />&nbsp;&nbsp;Status:</label>
                        <div className='mx-2'>
                            <select className={"form-control"} value={statusVar}
                                onChange={
                                    (e) => {
                                        sortData(dept, e.target.value)
                                        setStatusVar(e.target.value)
                                    }
                                }>
                                {/* <option value="">--Select--</option> */}
                                <option value="all">All</option>
                                <option value="0">Not Started</option>
                                <option value="1">Work in progress</option>
                                <option value="9">Completed</option>
                            </select >
                        </div>

                        {
                            isHistoryModal ? <>

                            </> : <>
                                <Button
                                    variant='warning'
                                    onClick={() => { onAddClick() }} >
                                    <BsFillPlusCircleFill className='me-2 fs-6' />Add
                                </Button>
                            </>
                        }
                    </Col>
                </Row>

                <Row className="mt-2 ">
                    <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12} className=''>
                        {
                            (filteredData.length == 0) ? <>
                                <Row>
                                    <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                                        <h1 className='text-danger p-5' style={{ textAlign: "center" }
                                        }>No Data Found</h1>
                                    </Col>
                                </Row>
                            </> : <>

                                <REGTable
                                    columns={columns}
                                    data={filteredData}
                                    hiddenColumns={hiddenColumns}
                                />
                            </>
                        }
                    </Col>
                </Row>

                <Modal size="xl"

                    aria-labelledby="contained-modal-title-vcenter"
                    centered
                    show={showModal}
                >
                    <Modal.Header>
                        <Modal.Title>
                            {initialValues?.isEdit === true ?
                                "Edit Program " : "Add Program "}
                        </Modal.Title> </Modal.Header>

                    <Modal.Body>
                        <Container className='outer-page-content-container-big-large-withoutstyle'>
                            <Formik
                                initialValues={initialValues}
                                enableReinitialize={true}
                                validationSchema={Yup.object().shape(
                                    {
                                        //csTxnId: Yup.mixed().required(`ID is mandatory`),
                                        //programeName: Yup.string().required(`Programe Name is mandatory`),
                                        deptId: Yup.mixed().required(`Department is mandatory`),
                                        dateLtrRef: Yup.mixed().required(`Date Letter Reference is mandatory`),
                                        status: Yup.mixed().required(`Whether Action is Completed is mandatory`),
                                        //subItemId: Yup.mixed().required(`Sub-Item is mandatory`),
                                        // deptRemarks: Yup.string().required(`Description is mandatory`),
                                        // conseq: Yup.string().required(`Consequence is mandatory`),
                                        // schemeNamedReviewStatus: Yup.mixed().required(`Status is mandatory`),
                                    })
                                }
                                onSubmit={(values, { resetForm }) => {
                                    onClickSaveData(values)
                                }
                                }
                            >
                                {(
                                    {
                                        errors,
                                        handleSubmit,
                                        values,
                                        setFieldValue,
                                        touched,

                                        handleChange,
                                        setValues,
                                    }) => (
                                    <form noValidate onSubmit={handleSubmit}>
                                        <Row className="m-3">
                                            {/* <Col xs={12} sm={12} md={4}
                                                lg={4} xl={4} xxl={4}>
                                                <label class="fw-bold"
                                                    htmlFor="csTxnId">
                                                    CSTXnID:<span
                                                        className="text-danger">*</span>
                                                </label>
                                                <Field
                                                    type="text"
                                                    name="csTxnId"
                                                    value={values?.csTxnId}
                                                    className="form-control"

                                                    onChange={(e) => {
                                                        setFieldValue("csTxnId",
                                                            e.target.value)
                                                    }
                                                    }
                                                    disabled
                                                />
                                                {touched.csTxnId && errors.csTxnId && (
                                                    <small
                                                        className="text-danger form-text">
                                                        {errors.csTxnId}
                                                    </small>
                                                )}
                                            </Col> */}
                                            <Col xs={12} sm={12}
                                                md={4} lg={4} xl={4} xxl={4} className='mb-4'>
                                                <label htmlFor="deptCodeCode">Department:
                                                    <span className="text-danger">*</span>
                                                </label>
                                                <Field name="deptId">
                                                    {({ field, form }) => (
                                                        <Form.Select
                                                            {...field}
                                                            disabled={(departments.length == 1 || initialValues?.isEdit)}
                                                            onChange={(e) => {

                                                                handleChange(e)
                                                            }
                                                            }
                                                        >
                                                            <option value="">Select</option>
                                                            {departments?.map((option, i) => (
                                                                <option key={i} value={option?.deptId}>
                                                                    {option?.deptId} - {option?.descriptionLong}
                                                                </option>
                                                            ))}
                                                        </Form.Select>
                                                    )}
                                                </Field>
                                                {touched.deptId && errors.deptId &&
                                                    <small className="text-danger form-text">{errors.deptId}</small>}

                                            </Col>
                                            <Col xs={12} sm={12} md={4} lg={4}
                                                xl={4} xxl={4}>
                                                <label class="fw-bold" htmlFor='status'>Whether Action is Completed :
                                                    <span className="text-danger">*</span></label>
                                                <Field name="status">
                                                    {({ field, form }) => (
                                                        <Form.Select
                                                            {...field}
                                                            onChange={(e) => {
                                                                setFieldValue("status",
                                                                    e.target.value)
                                                            }}
                                                        >
                                                            <option value="">--Select--</option>
                                                            {/* <option value="0">Not Started */}

                                                            {/* </option> */}
                                                            <option value="1">Work in progress

                                                            </option>
                                                            <option value="3">Completed

                                                            </option>



                                                        </Form.Select>)}

                                                </Field>
                                                {touched.status && errors.status &&
                                                    <small className="text-danger form-text">{errors.status}</small>}
                                            </Col>
                                            <Col xs={12} sm={12} md={12} lg={12} xl={12}
                                                xxl={12}>
                                                <label class="fw-bold"
                                                    htmlFor="dateLtrRef">
                                                    Date Letter Reference:{remaininCharacters(DETAILS_OF_WORK_LENGTH, values?.dateLtrRef)
                                                    }
                                                </label>
                                                <Form.Control as="textarea"
                                                    rows={3}
                                                    name="dateLtrRef"
                                                    value={values?.dateLtrRef}
                                                    className="form-control"

                                                    maxLength={DETAILS_OF_WORK_LENGTH}
                                                    onChange={(e) => {
                                                        handleChange(e);
                                                    }} />

                                                {touched.dateLtrRef && errors.dateLtrRef && (
                                                    <small className="text-danger form-text">
                                                        {errors.dateLtrRef}
                                                    </small>
                                                )
                                                }
                                            </Col>


                                            <Col xs={12} sm={12} md={12} lg={12} xl={12}
                                                xxl={12}>
                                                <label class="fw-bold"
                                                    htmlFor="statusNote">
                                                    Status Notes:{remaininCharacters(MORE_DETAILS_OF_WORK_LENGTH, values?.statusNote)}
                                                </label>
                                                <Form.Control as="textarea"
                                                    rows={3}
                                                    name="statusNote"
                                                    value={values?.statusNote

                                                    }
                                                    className="form-control"
                                                    maxLength={MORE_DETAILS_OF_WORK_LENGTH}
                                                    onChange={(e) => {
                                                        handleChange(e);
                                                    }}
                                                />
                                                {touched.statusNote
                                                    && errors.statusNote && (
                                                        <small className="text-danger form-text">
                                                            {errors.statusNote}
                                                        </small>
                                                    )}
                                            </Col>
                                            <Col xs={12} sm={12} md={12} lg={12}
                                                xl={12} xxl={12}>
                                                <label
                                                    class="fw-bold" htmlFor="actionableItem">
                                                    Actionable Item:{remaininCharacters(MORE_DETAILS_OF_WORK_LENGTH, values?.actionableItem)}
                                                </label>
                                                <Form.Control as="textarea"
                                                    rows={3}
                                                    name="actionableItem"
                                                    value={values?.actionableItem}
                                                    className="form-control"
                                                    maxLength={MORE_DETAILS_OF_WORK_LENGTH}
                                                    onChange={(e) => {
                                                        handleChange(e);
                                                    }
                                                    }
                                                />
                                                {touched.actionableItem
                                                    && errors.actionableItem && (
                                                        <small className="text-danger form-text">
                                                            {errors.actionableItem}
                                                        </small>
                                                    )
                                                }
                                            </Col>
                                            <Col xs={12} sm={12} md={12}
                                                lg={12} xl={12} xxl={12}>
                                                <label class="fw-bold" htmlFor="remarks">
                                                    Remarks:{remaininCharacters(MORE_DETAILS_OF_WORK_LENGTH,
                                                        values?.remarks)}
                                                </label>
                                                <Form.Control as="textarea"
                                                    rows={3}
                                                    name="remarks"
                                                    value={values?.remarks}
                                                    className="form-control"
                                                    maxLength={MORE_DETAILS_OF_WORK_LENGTH}
                                                    onChange={(e) => {
                                                        handleChange(e);
                                                    }}
                                                />
                                                {touched.remarks && errors.remarks &&
                                                    (
                                                        <small className="text-danger form-text">
                                                            {errors.remarks}
                                                        </small>
                                                    )}
                                            </Col>
                                        </Row>
                                        <Col xs={12} sm={12} md={3}
                                            lg={3} xl={3} xxl={3} className="m-3">
                                            <Button type="submit">
                                                {values?.isEdit ? "Update "
                                                    : "Save "}
                                            </Button>
                                            &nbsp; &nbsp;
                                            &nbsp;
                                            <Button
                                                type="button"
                                                variant="warning"
                                                onClick={() => {
                                                    setshowModal(false);
                                                }} >

                                                Cancel
                                            </Button>
                                        </Col>

                                    </form>
                                )}</Formik>

                        </Container>
                    </Modal.Body>
                </Modal>
                <ConfirmationModal show={show}
                    message="Are you sure want to proceed?"
                    cancel={() => setShow(false)}
                    confirm={() => {
                        // onClickDeleteData()
                    }} />


                <Modal
                    size="xl"
                    aria-labelledby="contained-modal-title-vcenter"
                    centered
                    show={updateHistoryModal}
                >

                    <Modal.Header>
                        <Col xs={12} sm={12} md={11}
                            lg={11} xl={11} xxl={11}
                        >
                            <Modal.Title>
                                Change History
                            </Modal.Title>
                        </Col>
                        <Col xs={12} sm={12} md={1} lg={1} xl={1}
                            xxl={1} className='text-end'>
                            <Button
                                type="button"
                                variant="danger"
                                onClick={() => {
                                    setUpdateHistoryModal(false);
                                }
                                }
                            >
                                Close
                            </Button>
                        </Col> </Modal.Header>

                    <Modal.Body>
                        <Container
                            className='outer-page-content-container-big-large-withoutstyle'>
                            {
                                updateHistoryData?.length > 0 ?
                                    <Col xs={12} sm={12} md={12}
                                        lg={12} xl={12} xxl={12}>
                                        <REGTable
                                            columns={updateHistoryColumns}
                                            data={updateHistoryData}

                                            pagination={true}
                                            paginationPerPage="10"
                                            persistTableHead={true}
                                        />
                                    </Col>
                                    :
                                    <Col xs={12} sm={12} md={12} lg={12}
                                        xl={12} xxl={12}>
                                        <h5 style={{ textAlign: 'center' }
                                        }>There is No History Available For Priority Subjects</h5>
                                    </Col>}
                            <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}
                                className="my-3 text-end">
                                <Button
                                    type="button" size='sm' variant="warning"

                                    onClick={() => {
                                        setUpdateHistoryModal(false);
                                    }}  >

                                    Cancel
                                </Button>
                            </Col>
                        </Container></Modal.Body>

                </Modal>


            </Container> </>


    )
}

export default ItemFivePostsVisitsOfHcm