import { Field, Formik } from "formik";
import FormHeader from "../../Components/Header/FormHeader";
import { Button, Col, Container, Modal, Form, Row, OverlayTrigger, Tooltip } from "react-bootstrap";
import StickyRowTopStrip from "../../Components/utils/StickyRowTopStrip";
import { useEffect, useState } from "react";
import masterService from "../CommonServices/masterService";
import { changeDateFormatForUpdatedOn, dateFormatStringWithoutTimeStamp, DELETE_ICON, DeleteConfirmationPopupWithIcon, DETAILS_OF_WORK_LENGTH, EDIT_ICON, MORE_DETAILS_OF_WORK_LENGTH, remaininCharacters, REMOVE_ICON, showNotification, VIEW_ICON } from "../CommonServices/commonFunctions";
import { BiPlusCircle } from "react-icons/bi";
import REGTable from "../Tables/RegularTable";
import * as Yup from 'yup';
import ConfirmationModal from "../CommonServices/ConfirmationDialog";
import { MdClose } from "react-icons/md";
import { FiFilter } from "react-icons/fi";
import { BsFillPlusCircleFill } from "react-icons/bs";

const WhitePapersMst = ({ isHistoryModal, historyDeptCode, fromDate, toDate }) => {
    const [show, setShow] = useState(false);
    const [showModal, setshowModal] = useState(false);
    const [cancelIndex, setCancelIndex] = useState('')
    const [annexureMstData, setAnnexureMstData] = useState([])
    const [annexureMaxId, setAnnexureMaxId] = useState('')
    const [row, setRow] = useState('')
    const [annexureList, setAnnexureList] = useState([]);
    const [whitePapersList, setWhitePapersList] = useState([]);
    const [departments, setDepartments] = useState([]);
    const [deptFilters, setDeptFilters] = useState('')
    const [currentWhitePaper, setCurrentWhitePaper] = useState('')
    const [whitePaperFilters, setWhitePaperFilters] = useState([])
    const [filteredData, setFilteredData] = useState([]);
    const [dept, setDept] = useState('all');
    const [status, setStatus] = useState('all');
    const [updateHistoryModal, setUpdateHistoryModal] = useState(false);
    const [updateHistoryData, setUpdateHistoryData] = useState([]);
    const [modalHeading, setModalHeading] = useState('');
    const getUpdatedHistoryDetails = (csTxnId, heading) => {
        masterService.getUpdatedHistoryDetails(csTxnId, 4).then(res => {
            setUpdateHistoryData(res?.data)
            setModalHeading(heading)
        }
        )
    }


    const updateHistoryColumns = [
        {
            id: "S.No",
            Header: () => <div style={{ textAlign: "center" }}>S.No</div>,
            Footer: "",
            accessor: (originalRow, index) => index + 1,
            Cell: ({ cell: { value } }) => (<div style={{ textAlign: "center" }}>{value}</div>),
        },
        {
            Header: 'Updated On',
            accessor: originalRow => dateFormatStringWithoutTimeStamp(originalRow?.deletedOn) || "-",
            Cell: ({ cell: { value } }) => (< div className="text-center">{value}</div>),
        },
        {
            Header: 'Status of the Action Taken',
            accessor: 'actionTaken',
            width: 180,
            Cell: ({ cell: { value } }) => {
                const words = value ? value?.split(' ') : [];
                const shortDescription = words?.slice(0, 2).join(' ');
                const displayDescription = words?.length > 3 ? `${shortDescription}...` : shortDescription;
                return (
                    <OverlayTrigger
                        placement="right"
                        width='10rem'
                        overlay={<Tooltip id={`tooltip-${value}`}>{value}</Tooltip>}
                    >
                        <div className="d-flex align-items-center">{displayDescription || '-'}</div>
                    </OverlayTrigger>
                );
            },
        },
        {
            Header: 'Status',
            accessor: 'remarks',
            width: 180,
            Cell: ({ cell: { value } }) => {
                const words = value ? value?.split(' ') : [];
                const shortDescription = words?.slice(0, 2).join(' ');
                const displayDescription = words?.length > 3 ? `${shortDescription}...` : shortDescription;
                return (
                    <OverlayTrigger
                        width='10rem'
                        placement="right"
                        overlay={<Tooltip id={`tooltip-${value}`}> {value} </Tooltip>}>
                        <div className="d-flex align-items-center"> {displayDescription || '-'} </div>
                    </OverlayTrigger>);
            },
        },
        {
            Header: "Status",
            accessor: 'status',
            Cell: ({ cell: { value } }) => (
                <div> {value == 0 ? "Not Started" : value == 1 ? "Work in progress" : value == 9 ? "Completed" : value} </div>),
        },
    ];



    const deptCode = localStorage.getItem("deptCode")
    const isDeptUser = deptCode == 0
    const [hiddenColumns, setHiddenColumns] = useState(isDeptUser ? [] : ["Delete"])

    const [initialValues, setInitialValues] = useState(
        {
            csTxnId: annexureMaxId,
            deptId: "",
            whitePaperId: '',
            annexure: '',
            actionableItem: '',
            refWpPgno: '',
            gistActionTaken: '',
            status: '',
            actionTaken: '',
            remarks: '',
            isEdit: false,
        }
    );

    const columns = [
        {
            id: "S.No",
            width: "5%",
            Header: () => <div style={{ textAlign: "center" }}>S.No</div>,
            Footer: "",
            accessor: (originalRow, index) => index + 1,
            Cell: ({ cell: { value } }) => (<div style={{ textAlign: "center" }}> {value}</div>),
        },
        {
            id: "Name of the White Paper",
            width: "12%",
            Header: () => <div style={{ textAlign: "center" }}>Name of the White Paper</div>,
            Footer: "",
            accessor: (originalRow, index) => originalRow?.wpName,
            Cell: ({ cell: { value } }) => (<div style={{ textAlign: "left" }}>{value} </div>),
        },
        {
            id: 'Department',
            Header: 'Department',
            width: "10%",
            accessor: 'deptId',
            Cell: ({ cell: { value } }) => (<div > {departments?.filter(x => x.deptId == value)[0]?.descriptionLong || "-"} </div>),
        },


        // {
        //     id: "Actionable Item",
        //     Header: () => <div style={{ textAlign: "center" }
        //     }>Actionable Item</div>,
        //     accessor: row => row?.actionableItem,
        //     Cell: ({ row, value }) => {
        //         let temp = ''
        //         temp = value
        //         return <div style={{ textAlign: 'left', minWidth: "190px" }}>

        //             {value?.split(',').map(item => (<div>
        //                 {item},</div>)
        //             )}
        //         </div>
        //     }
        // },
        {
            id: 'Actionable Item',
            Header: 'Actionable Item',
            width: "15%",
            accessor: 'actionableItem',
            Cell: ({ cell: { value } }) => {
                const words = value ? value?.split(' ') : [];
                const shortDescription = words?.slice(0, 4).join(' ');
                const displayDescription = words?.length > 3 ? `${shortDescription}...` : shortDescription;
                return (
                    <OverlayTrigger
                        placement="right"
                        width='10rem'
                        overlay={<Tooltip id={`tooltip-${value}`}> {value} </Tooltip>}
                    >
                        <div className="d-flex align-items-center"> {displayDescription || '-'}  </div>
                    </OverlayTrigger>
                );
            },
        },
        {
            Header: 'Ref. Pg. No.',
            width: "5%",
            accessor: 'refWpPgno',
            Cell: ({ value }) => <div style={{ textAlign: 'center' }}>{value === "" ? "-" : value}</div>
        },
        // {
        //     id: "Gist Action Taken",
        //     Header: () => <div style={{ textAlign: "center" }}>
        //         Gist Action Taken</div>,
        //     accessor: row => row?.gistActionTaken,
        //     Cell: ({ row, value }) => {
        //         let temp = ''
        //         temp = value
        //         return <div style={{
        //             textAlign: 'left',
        //             minWidth: "190px"
        //         }}>

        //             {value?.split(',').map(item => (<div>{item},</div>)
        //             )}
        //         </div>
        //     }
        // },
        {
            id: 'Gist Action Taken',
            Header: 'Gist Action Taken',
            accessor: 'gistActionTaken',
            width: "15%",
            Cell: ({ cell: { value } }) => {
                const words = value ? value?.split(' ') : [];
                const shortDescription = words?.slice(0, 4).join(' ');
                const displayDescription = words?.length > 3 ? `${shortDescription}...` : shortDescription;
                return (
                    <OverlayTrigger
                        placement="right"
                        width='10rem'
                        overlay={<Tooltip id={`tooltip-${value}`}> {value} </Tooltip>}
                    >
                        <div className="d-flex align-items-center"> {displayDescription || '-'}  </div>
                    </OverlayTrigger>
                );
            },
        },
        {
            id: 'Status',
            Header: 'Status',
            width: "8%",
            accessor: 'status',
            Cell: ({ cell: { value } }) => (
                <div>
                    {value == 0 ? "Not Started" : value == 1 ? "Work in progress" : value == 9 ? "Completed" : value}
                </div>),
        },
        // {
        //     id: "Action Taken",
        //     Header: () => <div style={{ textAlign: "center" }}>Action Taken
        //     </div>,
        //     accessor: row => row?.actionTaken,
        //     Cell: ({ row, value }) => {
        //         let temp = ''
        //         temp = value
        //         return <div style={{
        //             textAlign: 'left', minWidth: "190px"
        //         }}>

        //             {value?.split(',').map(item => (
        //                 <div>{item},</div>))}
        //         </div>
        //     }
        // },

        {
            Header: 'Status Action Taken',
            accessor: 'actionTaken',
            width: "10%",
            Cell: ({ cell: { value } }) => {
                const words = value ? value?.split(' ') : [];
                const shortDescription = words?.slice(0, 4).join(' ');
                const displayDescription = words?.length > 3 ? `${shortDescription}...` : shortDescription;
                return (
                    <OverlayTrigger
                        width='14rem'
                        placement="right"
                        overlay={<Tooltip id={`tooltip-${value}`}> {value} </Tooltip>}
                    >
                        <div className="d-flex align-items-center"> {displayDescription || '-'}  </div>
                    </OverlayTrigger>
                );
            },
        },
        // {
        //     Header: 'Last Update On',
        //     accessor: 'updatedOn',
        //     Cell: ({ cell: { value } }) => (< div className="">
        //         {changeDateFormatForUpdatedOn(value)}
        //     </div>),
        // },
        {
            Header: 'Last Update On',
            width: "10%",
            accessor: 'updatedOn',
            Cell: ({ cell: { value } }) => (< div style={{ textAlign: 'left' }}>{changeDateFormatForUpdatedOn(value)} </div>),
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

                                originalRow?.priorityItemDesc)
                            setUpdateHistoryModal(true);
                        }


                        } />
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
                                className="text-success"
                                onClick={() => {
                                    onClickEditData(originalRow);
                                }


                                } />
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
                                <DELETE_ICON size="20" className="text-danger" /></>}
                                confirm={() => {


                                    onClickDeleteData(originalRow?.csTxnId)
                                }} />

                        </div>
                    ),
                    button: true,
                },
            ]
        )
        // {
        //     id: "View",
        //     width: "12%",
        //     Header: () => <div style={{ textAlign: "center" }}>Action</div>,
        //     accessor: (originalRow, index) => (<div style={{ textAlign: "center" }}>
        //         <Button size="sm" variant="primary" className="me-2">
        //             <VIEW_ICON
        //                 onClick={() => {
        //                     getUpdatedHistoryDetails(originalRow?.csTxnId, originalRow?.priorityItemDesc)
        //                     setUpdateHistoryModal(true);
        //                 }}
        //             />
        //         </Button>
        //         <Button size="sm" variant="warning" className="me-2">
        //             <EDIT_ICON
        //                 onClick={() => {
        //                     onClickEditData(originalRow);
        //                 }}
        //             />
        //         </Button>
        //         <Button size="sm" variant="danger">
        //             <DeleteConfirmationPopupWithIcon component={<><DELETE_ICON /></>}
        //                 confirm={() => {
        //                     onClickDeleteData(originalRow?.csTxnId)
        //                 }}
        //             />
        //         </Button>
        //     </div>
        //     ),
        //     button: true,
        // },

        // {
        //     id: "Edit",
        //     width: "5%",
        //     Header: () => <div style={{ textAlign: "center" }}>Edit</div>,
        //     accessor: (originalRow, index) => (
        //         <div style={{ textAlign: "center" }}>
        //             <EDIT_ICON
        //                 size="20"
        //                 className="text-primary"
        //                 onClick={() => {
        //                     onClickEditData(originalRow);
        //                 }}
        //             />
        //         </div>),
        //     button: true,
        // },
        // {
        //     id: "Del",
        //     width: "5%",
        //     Header: () => <div style={{ textAlign: "center" }}>Delete</div>,

        //     accessor: (originalRow, index) => (
        //         <div style={{ textAlign: "center" }}>
        //             <DeleteConfirmationPopupWithIcon component={<>
        //                 <DELETE_ICON size="20" className="text-danger" /></>}
        //                 confirm={() => {
        //                     onClickDeleteData(originalRow?.csTxnId)
        //                 }} />
        //         </div>),
        //     button: true,
        // },
    ]



    const getAnexList = () => {
        masterService.getAnnexureListMst().then(res => {
            setAnnexureList(res.data)
        })
    }
    const getWhitePapersList = (deptId) => {
        masterService.getWhitePapersList(deptId).then(res => {
            setWhitePapersList(res.data)
        })
    }
    const getAnnexMaxId = () => {
        masterService.getAnnexureMaxIdMst().then((res) => {
            setAnnexureMaxId(res?.data);
            console.log("annexure list==>", annexureList);

        });
    };
    const getFilters = (data) => {
        let departmentFilters = [];
        data.map(x => {
            if (!departmentFilters.includes(x?.deptId))
                departmentFilters.push(x?.deptId)
        })
        setDeptFilters(departmentFilters)

        let paperFilters = [];
        data.map(x => {
            if (!paperFilters.includes(x?.wpName))
                paperFilters.push(x?.wpName)
        })
        setWhitePaperFilters(paperFilters)

    }


    const sortData = (dept, statusData, whitePaper) => {
        if (dept == 'all' && statusData == 'all' && whitePaper == 'all') {
            setFilteredData(annexureMstData)
        } else {
            if ((dept == 'all') && (statusData == 'all')) {
                setFilteredData(annexureMstData?.filter(x => x.wpName == whitePaper))
            }
            else if ((statusData == 'all') && (whitePaper == 'all')) {
                setFilteredData(annexureMstData?.filter(x => x.deptId == dept))
            }
            else if ((dept == 'all') && (whitePaper == 'all')) {
                setFilteredData(annexureMstData?.filter(x => x.status == statusData))
            }
            else if (dept == 'all') {
                setFilteredData(annexureMstData?.filter(x => x.status == statusData).filter(x => x.wpName == whitePaper))
            }
            else if (statusData == 'all') {
                setFilteredData(annexureMstData?.filter(x => x.deptId == dept).filter(x => x.wpName == whitePaper))
            } else {
                setFilteredData(annexureMstData?.filter(x => x.deptId == dept).filter(x => x.status == statusData).filter(x => x.wpName == whitePaper))
            }

        }
    }



    const sortDataLoaded = (dept, data) => {
        if (dept == 'all') {
            setFilteredData(data)
        } else {
            setFilteredData(data?.filter(x => x.deptId == dept))
        }
    }
    const getAnnexMstData = () => {
        if (isHistoryModal) {
            masterService.getItemChangeHistory('4', historyDeptCode, fromDate, toDate).then(res => {
                setAnnexureMstData(res?.data);
                console.log('getdata', res?.data);
                getFilters(res?.data)
                if (deptCode == 0)
                    sortDataLoaded(dept, res?.data)
                else
                    sortDataLoaded(deptCode, res?.data)
            })
        } else {
            masterService.getAnnexureMasterData().then((res) => {
                setAnnexureMstData(res?.data);
                console.log('getdata', res?.data);
                getFilters(res?.data)
                if (deptCode == 0)
                    sortDataLoaded(dept, res?.data)
                else
                    sortDataLoaded(deptCode, res?.data)
            });
        }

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
        let formData = {
            ...values,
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
            whitePaperId: '',
            actionTaken: '',
            remarks: '',
            isEdit: false,

        });
        setshowModal(true);
    };

    const onClickEditData = (originalRow) => {
        getWhitePapersList(originalRow?.deptId)
        setInitialValues({
            ...initialValues,
            csTxnId: originalRow?.csTxnId,
            deptId: originalRow?.deptId,
            annexure: originalRow?.annexureNo,
            whitePaperId: originalRow?.whitePaperId,
            wpName: originalRow?.wpName,
            whitePaperOrder: originalRow?.whitePaperOrder,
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

    const onClickDeleteData = (csTxnId) => {
        setShow(false)
        masterService.DeleteAnnexureMaster(csTxnId).then(res => {
            if (res?.data?.status === 'success') {
                showNotification("success", res.data.message)
                getAnnexMstData()
            }
            else {
                showNotification("error", res.data.message)
            }
        })
    }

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
                                    <h1 className=''>White Papers </h1>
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


                <Row className="mb-2  d-flex justify-content-end">
                    <Col xs={12} sm={12} md={4} lg={4} xl={4} xxl={4}>
                        <label className="fw-bold" htmlFor="filter2">Name of the White Paper: </label>
                        <select
                            className="form-control"
                            name='filter2'
                            value={currentWhitePaper}
                            onChange={e => {
                                sortData(dept, status, e.target.value)
                                setCurrentWhitePaper(e.target.value)
                            }}
                        >
                            <option value='all'>ALL</option>
                            {whitePaperFilters.map(x => <> <option value={x}>{x} </option> </>)}
                        </select>
                    </Col>
                    <Col xs={12} sm={12} md={4} lg={4} xl={4} xxl={4}>
                        <label className="fw-bold" htmlFor="filter2"> Department: </label>
                        <select
                            className="form-control"
                            name='filter2'
                            value={dept}
                            onChange={e => {
                                sortData(e.target.value, status, currentWhitePaper)
                                setDept(e.target.value);
                            }}
                            disabled={departments.length == 1}
                        >
                            {departments.length == 1 ? <>
                                <option value='all'>{departments.filter(x => x?.deptId == deptCode)[0]?.descriptionLong}</option>
                            </> : <><option value='all'>ALL</option>
                            </>}
                            {departments.filter(x => deptFilters.includes(x?.deptId)).map(x =>
                                <>
                                    <option value={x?.deptId}>{x?.descriptionLong} </option>
                                </>
                            )}
                        </select>
                    </Col>
                    <Col xs={12} sm={12} md={2} lg={2} xl={2} xxl={2}>
                        <label className='fw-bold'>Status:</label>
                        <select className={"form-control"} value={status}
                            onChange={
                                (e) => {
                                    sortData(dept, e.target.value, currentWhitePaper)
                                    setStatus(e.target.value)
                                }
                            }>
                            <option value="all">All</option>
                            <option value="0">Not Started</option>
                            <option value="1">Work in progress</option>
                            <option value="9">Completed</option>
                        </select >
                    </Col>

                    <Col xxs={12} sm={12} md={2} lg={2} xl={2} xxl={2} className='mt-4 d-flex justify-content-end'>

                        {
                            isHistoryModal ? <>

                            </> : <>
                                <Button
                                    variant="warning"
                                    onClick={() => {
                                        onAddClick()
                                    }}> <BsFillPlusCircleFill /> Add Annexure
                                </Button>&nbsp;
                            </>
                        }
                    </Col>
                </Row>


                {/* table data */}
                <Row className="mt-2">
                    <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                        {
                            (filteredData.length == 0) ? <>
                                <Row>
                                    <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                                        <h1 className='text-danger p-5' style={{ textAlign: "center" }}>No Data Found</h1>
                                    </Col>
                                </Row>
                            </> :
                                <>
                                    <REGTable columns={columns} data={filteredData}
                                        hiddenColumns={hiddenColumns}
                                    />
                                </>

                        }
                    </Col>
                </Row>

                <Modal
                    size="xl"
                    aria-labelledby="contained-modal-title-vcenter"
                    centered
                    show={showModal}
                >
                    <Modal.Header>
                        <Modal.Title> {initialValues?.isEdit === true ? "Edit Program " : "Add Program "} </Modal.Title>
                    </Modal.Header>
                    <Modal.Body>
                        <Container className='outer-page-content-container-big-large-withoutstyle'>
                            <Formik
                                initialValues={initialValues}
                                enableReinitialize={true}
                                validationSchema={Yup.object().shape({

                                    deptId: Yup.string().nullable().required("Required"),
                                    whitePaperId: Yup.string().nullable().required("Required"),
                                    annexure: Yup.string().nullable().required("Required"),
                                    actionableItem: Yup.string().nullable().required("Required"),
                                    refWpPgno: Yup.string().nullable().required("Required"),
                                    gistActionTaken: Yup.string().nullable().required("Required"),
                                    status: Yup.number().nullable().required("Required"),
                                    actionTaken: Yup.string().nullable().required("Required"),
                                    remarks: Yup.string().nullable().required("Required"),

                                })}
                                onSubmit={(values, { resetForm }) => {
                                    onClickSaveData(values)
                                }}
                            >
                                {({
                                    errors,
                                    values,
                                    setFieldValue,
                                    handleSubmit,
                                    touched,
                                    handleChange,
                                    setValues,
                                }) => (
                                    <form noValidate onSubmit={handleSubmit}>
                                        <Row className="mb-3">
                                            {/* <Col xs={12} sm={12} md={4} lg={4} xl={4} xxl={4}>
                                                <label className="fw-bold" htmlFor="csTxnId"> Annexure ID:<span className="text-danger">*</span> </label>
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
                                                {touched.csTxnId && errors.csTxnId && (<small className="text-danger form-text"> {errors.csTxnId} </small>)}
                                            </Col> */}

                                            <Col xs={12} sm={12} md={4} lg={4} xl={4} xxl={4}>
                                                <label htmlFor="deptCodeCode">Department :<span className="text-danger">*</span>  </label>
                                                <Field name="deptId">
                                                    {({ field, form }) => (
                                                        <Form.Select
                                                            {...field}
                                                            disabled={(departments.length == 1 || initialValues?.isEdit)}
                                                            onChange={(e) => {
                                                                handleChange(e)
                                                                getWhitePapersList(e.target.value)
                                                            }}
                                                        >
                                                            <option value="">Select</option>
                                                            {departments?.map((option, i) => (
                                                                <option key={i} value={option?.deptId}>{option?.deptId} - {option?.descriptionLong} </option>
                                                            ))}
                                                        </Form.Select>
                                                    )}
                                                </Field>
                                                {touched.deptId && errors.deptId && <small className="text-danger form-text">{errors.deptId}</small>}
                                            </Col>
                                            <Col xs={12} sm={12} md={4} lg={4} xl={4} xxl={4}>
                                                <label htmlFor="whitePaperId">White paper :</label>
                                                <Field name="whitePaperId">
                                                    {({ field, form }) => (
                                                        <Form.Select
                                                            {...field}
                                                            onChange={(e) => {
                                                                let filterName = whitePapersList.filter(item => item.whitePaperId == e.target.value);
                                                                setFieldValue("wpName", filterName[0]?.whitePaperName)
                                                                setFieldValue("whitePaperOrder", filterName[0]?.displayOrder)
                                                                handleChange(e)
                                                            }}
                                                        >
                                                            <option value="">--Select--</option>
                                                            {whitePapersList?.map((option, i) => (
                                                                <option
                                                                    key={i}
                                                                    value={option?.whitePaperId}>{option?.whitePaperName}
                                                                </option>
                                                            ))}
                                                        </Form.Select>
                                                    )}
                                                </Field>
                                                {touched.whitePaperId && errors.whitePaperId && <small className="text-danger form-text">{errors.whitePaperId}</small>}
                                            </Col>
                                            <Col xs={12} sm={12} md={4} lg={4} xl={4} xxl={4}>
                                                <label htmlFor="annexure">Annexure Name :<span className="text-danger">*</span> </label>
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
                                                                <option
                                                                    key={i}
                                                                    value={option?.annexid}>{option?.annexid} - {option?.annexname}
                                                                </option>
                                                            ))}
                                                        </Form.Select>
                                                    )}
                                                </Field>
                                                {touched.annexure && errors.annexure && <small className="text-danger form-text">{errors.annexure}</small>}
                                            </Col>


                                        </Row>

                                        <Row className="mb-3">
                                            <Col xs={12} sm={12} md={4} lg={4} xl={4} xxl={4}>
                                                <label className="fw-bold" htmlFor="refWpPgno">Reference page No's :<span className="text-danger">*</span> </label>
                                                <Field
                                                    type="text"
                                                    name="refWpPgno"
                                                    value={values?.refWpPgno}
                                                    className="form-control"
                                                    maxLength={500}
                                                    onChange={(e) => {
                                                        handleChange(e);
                                                    }}
                                                />
                                                {touched.refWpPgno && errors.refWpPgno && (<small className="text-danger form-text"> {errors.refWpPgno} </small>)}
                                            </Col>
                                            <Col xs={12} sm={12} md={4} lg={4} xl={4} xxl={4}>
                                                <label className="fw-bold" htmlFor='status'>Status :<span className="text-danger">*</span> </label>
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
                                                {touched.status && errors.status && <small className="text-danger form-text">{errors.status}</small>}
                                            </Col>
                                        </Row>

                                        <Row className="mb-3">
                                            <Col xs={12} sm={12} md={6} lg={6} xl={6} xxl={6}>
                                                <label className="fw-bold" htmlFor="actionableItem">
                                                    Actionable Item :{remaininCharacters(MORE_DETAILS_OF_WORK_LENGTH, values?.actionableItem)} <span className="text-danger">*</span>
                                                </label>
                                                <Form.Control
                                                    as="textarea"
                                                    rows={3}
                                                    name="actionableItem"
                                                    value={values?.actionableItem}
                                                    className="form-control"
                                                    maxLength={MORE_DETAILS_OF_WORK_LENGTH}
                                                    onChange={(e) => {
                                                        handleChange(e);
                                                    }} />
                                                {touched.actionableItem && errors.actionableItem && (<small className="text-danger form-text"> {errors.actionableItem}</small>)}
                                            </Col>
                                            <Col xs={12} sm={12} md={6} lg={6} xl={6} xxl={6}>
                                                <label className="fw-bold" htmlFor="gistActionTaken">
                                                    Gist Action Taken :{remaininCharacters(MORE_DETAILS_OF_WORK_LENGTH, values?.gistActionTaken)} <span className="text-danger">*</span>
                                                </label>
                                                <Form.Control as="textarea" rows={3}
                                                    name="gistActionTaken"
                                                    value={values?.gistActionTaken}
                                                    className="form-control"
                                                    maxLength={MORE_DETAILS_OF_WORK_LENGTH}
                                                    onChange={(e) => {
                                                        handleChange(e);
                                                    }}
                                                />
                                                {touched.gistActionTaken && errors.gistActionTaken && (<small className="text-danger form-text"> {errors.gistActionTaken} </small>)}
                                            </Col>
                                        </Row>

                                        <Row className="mb-3">
                                            <Col xs={12} sm={12} md={6} lg={6} xl={6} xxl={6}>
                                                <label className="fw-bold" htmlFor="actionTaken">
                                                    Status Action Taken :{remaininCharacters(MORE_DETAILS_OF_WORK_LENGTH, values?.actionTaken)} <span className="text-danger">*</span>
                                                </label>
                                                <Form.Control as="textarea" rows={3}
                                                    name="actionTaken"
                                                    value={values?.actionTaken}
                                                    className="form-control"
                                                    maxLength={MORE_DETAILS_OF_WORK_LENGTH}
                                                    onChange={(e) => {
                                                        handleChange(e);
                                                    }}
                                                />
                                                {touched.actionTaken && errors.actionTaken && (<small className="text-danger form-text"> {errors.actionTaken} </small>)}
                                            </Col>

                                            <Col xs={12} sm={12} md={6} lg={6} xl={6} xxl={6}>
                                                <label className="fw-bold" htmlFor="remarks">
                                                    Remarks:{remaininCharacters(MORE_DETAILS_OF_WORK_LENGTH, values?.remarks)} <span className="text-danger">*</span>
                                                </label>
                                                <Form.Control as="textarea" rows={3}
                                                    name="remarks"
                                                    value={values?.remarks}
                                                    className="form-control"
                                                    maxLength={MORE_DETAILS_OF_WORK_LENGTH}
                                                    onChange={(e) => {
                                                        handleChange(e);
                                                    }} />
                                                {touched.remarks && errors.remarks && (<small className="text-danger form-text"> {errors.remarks}  </small>)}
                                            </Col>
                                        </Row>

                                        <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12} className="d-flex justify-content-end">
                                            <Button type="submit" className="me-2"> {values?.isEdit ? "Update " : "Save "} </Button>
                                            <Button type="button" variant="danger" onClick={() => { setshowModal(false); }}>Cancel</Button>
                                        </Col>

                                    </form>
                                )}
                            </Formik>
                        </Container>
                    </Modal.Body>
                </Modal>

                <Modal
                    size="xl"
                    aria-labelledby="contained-modal-title-vcenter"
                    centered
                    show={updateHistoryModal}
                >
                    <Modal.Header>
                        <Col xs={12} sm={12} md={11} lg={11} xl={11} xxl={11}>
                            <Modal.Title> Change History </Modal.Title>
                        </Col>
                        <Col xs={12} sm={12} md={1} lg={1} xl={1} xxl={1} className='text-end'>
                            <Button
                                type="button"
                                variant="danger"
                                onClick={() => {
                                    setUpdateHistoryModal(false);
                                }}
                            >  Close
                            </Button>
                        </Col>
                    </Modal.Header>
                    <Modal.Body>
                        <Container className='outer-page-content-container-big-large-withoutstyle'>
                            {
                                updateHistoryData?.length > 0 ?
                                    <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                                        <REGTable
                                            columns={updateHistoryColumns}
                                            data={updateHistoryData}
                                            pagination={true}
                                            paginationPerPage="10"
                                            persistTableHead={true}
                                        />
                                    </Col>
                                    :
                                    <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                                        <h5 style={{ textAlign: 'center' }}>There is No History Available For Priority Subjects </h5>
                                    </Col>
                            }
                            <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12} className="my-3 text-end">
                                <Button
                                    type="button"
                                    size='sm'
                                    variant="warning"
                                    onClick={() => {
                                        setUpdateHistoryModal(false);
                                    }}
                                >
                                    Cancel
                                </Button>
                            </Col>
                        </Container>
                    </Modal.Body>
                </Modal>
            </Container >

            <ConfirmationModal
                show={show}
                message="Are you sure want to proceed?"
                cancel={() => setShow(false)}
                confirm={() => {
                    // onClickDeleteData()
                }}
            />
            <Row style={{ marginBottom: '1em' }}> </Row> </>
    )
}
export default WhitePapersMst;