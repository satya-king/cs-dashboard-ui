import { Field, Formik } from 'formik';
import React, { useEffect, useState } from 'react';
import { Button, Col, Container, Form, Modal, OverlayTrigger, Row, Tooltip } from "react-bootstrap";
import { BsFillPlusCircleFill } from 'react-icons/bs';
import { FiFilter } from 'react-icons/fi';
import { MdClose } from "react-icons/md";
import Select from "react-select";
import * as Yup from 'yup';
import FormHeader from '../../Components/Header/FormHeader';
import { changeDateFormatForUpdatedOn, dateFormatStringWithoutTimeStamp, DELETE_ICON, DeleteConfirmationPopupWithIcon, DETAILS_OF_WORK_LENGTH, EDIT_ICON, MORE_DETAILS_OF_WORK_LENGTH, remaininCharacters, showNotification, VIEW_ICON } from '../CommonServices/commonFunctions';
import ConfirmationModal from '../CommonServices/ConfirmationDialog';
import masterService from '../CommonServices/masterService';
import REGTable from '../Tables/RegularTable';
import StickyRowTopStrip from '../../Components/utils/StickyRowTopStrip';
import SortTable from '../Tables/SortTable';



const SchemeMasterSimple = ({ historyItemId, isHistoryModal, historyDeptCode, fromDate, toDate }) => {
    const [roleMasterData, setRoleMasterData] = useState([]);
    const [show, setShow] = useState(false);
    const [showModal, setshowModal] = useState(false);
    const [updateHistoryModal, setUpdateHistoryModal] = useState(false);
    const [updateHistoryData, setUpdateHistoryData] = useState([]);
    const [cancelIndex, setCancelIndex] = useState('')
    const [row, setRow] = useState('')
    const [roleMaxId, setroleMaxId] = useState();
    const [canBeEdited, setCanBeEdited] = useState(true);
    const [departments, setDepartments] = useState([]);
    const [filters, setFilters] = useState([]);
    const [deptFilters, setDeptFilters] = useState([]);
    const [filteredData, setFilteredData] = useState([]);
    const [dept, setDept] = useState('all');
    const [task, setTask] = useState('all');
    const [status, setStatus] = useState('all');
    const [statusData, setStatusData] = useState('');
    const [modalHeading, setModalHeading] = useState('');
    const deptCode = localStorage.getItem("deptCode")
    const isDeptUser = deptCode == 0
    const [hiddenColumns, setHiddenColumns] = useState(isDeptUser ? [] : ["Delete"])

    const getSchemeItems = () => {
        masterService.getPdfSchemeItems().then(res => {
            setFilters(res.data)
        })
    }
    const getUpdatedHistoryDetails = (csTxnId, heading) => {
        masterService.getUpdatedHistoryDetails(csTxnId, 2).then(res => {
            setUpdateHistoryData(res?.data)
            setModalHeading(heading)
        })
    }

    const [initialValues, setInitialValues] = useState({
        csTxnId: roleMaxId,
        itemId: "",
        subItemId: "",
        subItemIdAdd: "",
        priorityItemDesc: "",
        gistProposal: "",
        efileNo: "",
        status: "",
        actionTaken: "",
        deptId: deptCode == 0 ? "" : deptCode,
        concSec: "",
        uid1: "",
        uid2: "",
        remarks: "",
        isEdit: false,
    });

    const columns = [
        {
            id: "S.No",
            width: "5%",
            Header: () => <div style={{ textAlign: "center" }}>S.No</div>,
            accessor: (originalRow, index) => index + 1,
            Cell: ({ cell: { value } }) => (
                <div style={{ textAlign: "center" }}>{value}</div>
            ),
        },
        // {
        //     Header: 'ID',
        //     accessor: 'csTxnId'
        // },
        // {
        //     Header: 'Item',
        //     width: "5%",
        //     accessor: 'itemId'
        // },
        // {
        //     Header: 'Sub-Item',
        //     accessor: 'subItemId'
        // },
        // {
        //     Header: 'Sub-Item Additional',
        //     accessor: 'subItemIdAdd'
        // },
        {
            Header: 'Department',
            width: "10%",
            accessor: 'deptId',
            Cell: ({ cell: { value } }) => (< div className="">
                <b>
                    {departments?.filter(x => x.deptId == value)[0]?.descriptionLong ||
                        "-"
                    }  </b>

            </div>),
        },

        {
            Header: 'Priority Subject',
            accessor: 'priorityItemDesc',
            width: "10%",
            Cell: ({ cell: { value } }) => {
                const words = value ? value?.split(' ') : [];
                const shortDescription = words?.slice(0, 3).join(' ');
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
                        <div
                            className="d-flex align-items-center"
                        >
                            {displayDescription || '-'}
                        </div>
                    </OverlayTrigger>
                );
            },
        },
        {
            Header: 'Gist of the Proposal',
            accessor: 'gistProposal',
            width: "10%",
            Cell: ({ cell: { value } }) => {
                const words = value ? value?.split(' ') : [];
                const shortDescription = words?.slice(0, 3).join(' ');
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
            Header: 'e-File No',
            width: "10%",
            accessor: 'efileNo'
        },
        {
            Header: "Status", width: "7%",
            accessor: 'status',
            Cell: ({ cell: { value } }) => (< div className="">
                <b>
                    {value == 0 ? "Not Started" : value == 1 ? "Work in progress" : value == 9 ? "Completed" : value}
                </b>
            </div>
            ),
        }, {

            Header: 'Status of the Action Taken',
            accessor: 'actionTaken',
            width: "10%",
            Cell: ({ cell: { value } }) => {
                const words = value ? value?.split(' ') :
                    [];

                const shortDescription = words?.slice(0, 2).join(' ');

                const displayDescription = words?.length > 3 ?
                    `${shortDescription}...` :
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
                            {displayDescription || '-'}
                        </div>
                    </OverlayTrigger>);
            },
        },

        {
            Header: 'Remarks',
            accessor: 'remarks',
            width: "10%",
            Cell: ({ cell: { value } }) => {
                const words = value ? value?.split(' ') :
                    [];
                const shortDescription = words?.slice(0, 2).join(' ');

                const displayDescription = words?.length > 3 ?
                    `${shortDescription}...` : shortDescription;

                return (
                    <OverlayTrigger
                        placement="right"
                        width='10rem'
                        overlay={<Tooltip id={`tooltip-${value}`}> {value}</Tooltip>}
                    >
                        <div
                            className="d-flex align-items-center">
                            {displayDescription
                                || '-'}
                        </div>
                    </OverlayTrigger>);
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
                        }} />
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
                                }}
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
                                <DELETE_ICON size="20" className="text-danger" /></>}
                                confirm={() => {
                                    onClickDeleteData(originalRow?.csTxnId)


                                }
                                }
                            />

                        </div>
                    ),
                    button: true,
                },
            ]
        )

        // {
        //     id: "View",
        //     width: "9%",
        //     Header: () => <div style={{ textAlign: "center" }}>Action</div>,
        //     accessor: (originalRow, index) => (
        //         <div style={{ textAlign: "center" }}>
        //             <Button className='me-2' size='sm' variant='primary'>
        //                 <VIEW_ICON
        //                     onClick={() => {
        //                         getUpdatedHistoryDetails(originalRow?.csTxnId, originalRow?.priorityItemDesc)
        //                         setUpdateHistoryModal(true);
        //                     }}
        //                 />
        //             </Button>
        //             <Button className='me-2' size='sm' variant='warning'>
        //                 <EDIT_ICON
        //                     onClick={() => {
        //                         onClickEditData(originalRow);
        //                     }}
        //                 />
        //             </Button>
        //             {
        //                 isDeptUser && <Button size='sm' variant='danger'>
        //                     <DeleteConfirmationPopupWithIcon component={<>
        //                         <DELETE_ICON /></>}
        //                         confirm={() => {
        //                             onClickDeleteData(originalRow?.csTxnId)
        //                         }}
        //                     />
        //                 </Button>
        //             }
        //         </div>
        //     ),
        //     button: true,
        // },

        // {
        //     id: "Edit",
        //     width: "5%",
        //     Header: () => <div style={{ textAlign: "center" }}>Edit</div>,
        //     accessor: (originalRow, index) => (
        //         <div style={{
        //             textAlign: "center"
        //         }}>
        //             <EDIT_ICON
        //                 size="20"
        //                 className="text-success"
        //                 onClick={() => {
        //                     onClickEditData(originalRow);
        //                 }}
        //             />

        //         </div>
        //     ),
        //     button: true,
        // },
        // {
        //     id: "Delete",
        //     width: "5%",
        //     Header: () => <div style={{ textAlign: "center" }}>Delete</div>,
        //     accessor: (originalRow, index) => (
        //         <div style={{
        //             textAlign: "center"
        //         }}>
        //             <DeleteConfirmationPopupWithIcon component={<>
        //                 <DELETE_ICON size="20" className="text-danger" /></>}
        //                 confirm={() => {
        //                     onClickDeleteData(originalRow?.csTxnId)
        //                 }} />

        //         </div>
        //     ),
        //     button: true,
        // },

    ];

    const updateHistoryColumns = [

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
            Header: 'e-File No',
            width: '12%',
            accessor: 'efileNo',
            Cell: ({ value }) => <div style={{ textAlign: 'left' }}>{value === "" ? "-" : value}</div>
        },
        {
            Header: 'Updated On',
            width: "10%",
            accessor: originalRow => dateFormatStringWithoutTimeStamp(originalRow?.deletedOn) || "-",
            Cell: ({ cell: { value } }) => (
                <div className="text-center"> {value}</div>),
        },
        {

            Header: "Status",
            width: "12%",
            accessor: 'status',
            Cell: ({ cell: { value } }) => (
                <div>
                    {value == 0 ? "Not Started" :
                        value == 1 ? "Work in progress" :
                            value == 9 ? "Completed" : value}
                </div>
            ),
        },
        {
            Header: 'Status of the Action Taken',
            accessor: 'actionTaken',
            Cell: ({ cell: { value } }) => {
                const words = value ? value?.split(' ') :
                    [];
                const shortDescription = words?.slice(0, 2).join(' ');
                const displayDescription = words?.length > 3 ? `${shortDescription}...` :
                    shortDescription;
                return (
                    <OverlayTrigger width='10rem'
                        placement="right"
                        overlay={
                            <Tooltip id={`tooltip-${value}`}  >
                                {value}
                            </Tooltip>
                        }
                    >
                        <div className="d-flex align-items-center">
                            {displayDescription || '-'}
                        </div>
                    </OverlayTrigger>);
            },
        },
        {
            Header: 'Remarks',
            accessor: 'remarks',
            Cell: ({ cell: { value } }) => {
                const words = value ? value?.split(' ') :
                    [];
                const shortDescription = words?.slice(0, 2).join(' ');
                const displayDescription = words?.length > 3 ? `${shortDescription}...` :
                    shortDescription;
                return (
                    <OverlayTrigger placement="right" width='10rem'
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
    ];



    const getFilters = (data) => {
        let departmentFilters = [];
        data.map(x => {
            if (!departmentFilters.includes(x?.deptId))
                departmentFilters.push(x?.deptId)
        })
        setDeptFilters(departmentFilters)
    }

    const getRoleMst = () => {
        if (isHistoryModal) {
            masterService.getItemChangeHistory(historyItemId, historyDeptCode, fromDate, toDate).then(res => {
                setRoleMasterData(res.data)
                sortDataLoaded(task, dept, "all", res?.data)
                setStatus("all")
                getFilters(res?.data)
            })
        } else {
            if (deptCode != 0) {
                masterService.getSchemeMaster(task, deptCode).then((res) => {
                    setRoleMasterData(res?.data);
                    // setFilteredData(res?.data)
                    sortDataLoaded(task, dept, "all", res?.data)
                    setStatus("all")
                    getFilters(res?.data)
                });
            }
            else {
                masterService.getSchemeMaster(task, dept).then((res) => {
                    setRoleMasterData(res?.data);
                    // setFilteredData(res?.data)
                    sortDataLoaded(task, dept, "all", res?.data)
                    setStatus("all")
                    getFilters(res?.data)
                });
            }
        }
    };
    const getRoleId = () => {
        masterService.getSchemeMaxId().then((res) => {
            setroleMaxId(res?.data);
        });
    };
    const onAddClick = (originalRow) => {
        getRoleId();
        setInitialValues({
            ...initialValues,
            csTxnId: roleMaxId,
            itemId: "",
            subItemId: "",
            subItemIdAdd: "",
            priorityItemDesc: "",
            gistProposal: "",
            efileNo: "",
            status: "",
            actionTaken: "",
            deptId: deptCode == 0 ? "" : deptCode,
            concSec: "",
            uid1: "",
            uid2: "",
            remarks: "",
            isEdit: false,
        });
        setshowModal(true);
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
            // masterService.getSchemeMasterByCode(deptCode).then((res) => {
            //     setRoleMasterData(res?.data);
            //     setFilteredData(res?.data)
            //     getFilters(res?.data)
            // });
        }
    }

    useEffect(() => {
        getRoleMst();
        getRoleId();
        getDeptListMaster();
        getSchemeItems();

        setCanBeEdited(parseInt(localStorage.getItem('deptCode') == 0) ? true : false)
    }, []);

    const onClickSaveData = (values) => {
        let formData = { ...values };
        if (values?.isEdit) {
            masterService.updateSchemeMaster(values?.csTxnId, formData).then((res) => {
                if (res?.data?.status === "success") {
                    showNotification("success", res?.data?.message);
                    getRoleMst();
                    setshowModal(false);
                } else {
                    showNotification("warning", res?.data?.message);
                }
            });
        }
        else {
            masterService.saveSchemeMaster(formData).then((res) => {
                if (res?.data?.status === "success") {
                    showNotification("success", res?.data?.message);
                    getRoleMst();
                    getRoleId();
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
            csTxnId: originalRow?.csTxnId,
            itemId: originalRow?.itemId,
            subItemId: originalRow?.subItemId,
            subItemIdAdd: originalRow?.subItemIdAdd,
            priorityItemDesc: originalRow?.priorityItemDesc,
            gistProposal: originalRow?.gistProposal,
            efileNo: originalRow?.efileNo,
            status: originalRow?.status,
            actionTaken: originalRow?.actionTaken,
            deptId: originalRow?.deptId,
            concSec: originalRow?.concSec,
            uid1: originalRow?.uid1,
            uid2: originalRow?.uid2,
            remarks: originalRow?.remarks,
            isEdit: true,
        });
        setshowModal(true);
    };



    const onClickDeleteData = (csTxnId) => {
        setShow(false)
        masterService.deleteSchemeMaster(csTxnId).then(res => {
            if (res?.data?.status === 'success') {
                showNotification("success", res.data.message)
                getRoleMst()
            }
            else {
                showNotification("error", res.data.message)
            }
        })
    }

    const sortData = (task, dept, status) => {
        if (task == 'all' && dept == 'all' && status == 'all') {
            setFilteredData(roleMasterData)
        } else {
            if (task == 'all' && dept == 'all') {
                setFilteredData(roleMasterData?.filter(x => x.status == status))
            } else if (task == 'all' && status == 'all') {
                setFilteredData(roleMasterData?.filter(x => x.deptId == dept))
            } else if (dept == 'all' && status == 'all') {
                setFilteredData(roleMasterData?.filter(x => x.itemId == task))
            }
            else if (task == 'all') {
                setFilteredData(roleMasterData?.filter(x => x.deptId == dept).filter(x => x.status == status))
            } else if (dept == 'all') {
                setFilteredData(roleMasterData?.filter(x => x.itemId == task).filter(x => x.status == status))
            } else if (status == 'all') {
                setFilteredData(roleMasterData?.filter(x => x.itemId == task).filter(x => x.deptId == dept))
            } else {
                setFilteredData(roleMasterData?.filter(x => x.itemId == task).filter(x => x.deptId == dept).filter(x => x.status == status))
            }
        }
    }

    const sortDataLoaded = (task, dept, status, data) => {
        if (task == 'all' && dept == 'all' && status == 'all') {
            setFilteredData(data)
        } else {
            if (task == 'all' && dept == 'all') {
                setFilteredData(data?.filter(x => x.status == status))
            } else if (task == 'all' && status == 'all') {
                setFilteredData(data?.filter(x => x.deptId == dept))
            } else if (dept == 'all' && status == 'all') {
                setFilteredData(data?.filter(x => x.itemId == task))
            }
            else if (task == 'all') {
                setFilteredData(data?.filter(x => x.deptId == dept).filter(x => x.status == status))
            } else if (dept == 'all') {
                setFilteredData(data?.filter(x => x.itemId == task).filter(x => x.status == status))
            } else if (status == 'all') {
                setFilteredData(data?.filter(x => x.itemId == task).filter(x => x.deptId == dept))
            } else {
                setFilteredData(data?.filter(x => x.itemId == task).filter(x => x.deptId == dept).filter(x => x.status == status))
            }
        }
    }


    const statusFilter = (value) => {
        if (value == 'all') {
            setFilteredData(roleMasterData)
        } else {
            setFilteredData(roleMasterData?.filter(x => x?.status == value))
        }
    }

    return (
        <>
            {
                isHistoryModal ? <>

                </> : <>
                    <FormHeader formHeading=""></FormHeader>
                    <Container fluid className='outer-page-content-container-big-large-withoutstyle'>
                        <Row className='mb-4'>
                            <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12} className="page-titlespacing mb-0 ">
                                <div className="inner-herbpage-service-title-menu m-0">
                                    <h1>Priority Subjects</h1>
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
                    <Col xs={12} sm={12} md={3} lg={3} xl={3} xxl={3}>
                        {/* <p style={{ color: 'red' }}><b>Note :</b> Adding new roles</p> */}
                        <label className='fw-6' htmlFor="filter"> Item: </label>
                        <select
                            className="form-control"
                            name='filter'
                            onChange={e => {
                                sortData(e.target.value, dept, status)

                                setTask(e.target.value);
                            }}
                        >
                            <option value='all'>ALL</option>
                            {
                                filters.map(x => <>
                                    <option value={x?.itemName}>{x?.itemName + ' - ' + x?.itemDescription}</option>
                                </>)
                            }
                        </select>
                    </Col>

                    <Col xs={12} sm={12} md={3} lg={3} xl={3} xxl={3}>
                        <label className='fw-6' htmlFor="filter2"> Department: </label>
                        <select
                            className="form-control"
                            name='filter2'
                            onChange={e => {
                                sortData(task, e.target.value, status)

                                setDept(e.target.value);
                            }}
                            disabled={departments.length == 1}
                        >
                            {departments.length == 1 ? <></> : <><option value='all'>ALL</option></>}
                            {
                                departments.map(x => <>
                                    <option value={x?.deptId}>{x?.descriptionLong}</option>
                                </>)
                            }
                        </select>
                    </Col>

                    <Col xs={12} sm={12} md={3} lg={3} xl={3} xxl={3} className="">
                        <label className='fw-6'> Status: </label>
                        <select className={"form-control"} value={status}
                            onChange={
                                (e) => {
                                    setStatus(e.target.value)
                                    sortData(task, dept, e.target.value)
                                }
                            }>
                            <option value="all">All</option>
                            <option value="0">Not Started</option>
                            <option value="1">Work in progress</option>
                            <option value="9">Completed</option>
                        </select >
                    </Col>

                    <Col xs={12} sm={12} md={2} lg={2} xl={2} xxl={2} className='mt-4 d-flex justify-content-end'>
                        {
                            isHistoryModal ? <>

                            </> : <>
                                <button onClick={() => { onAddClick() }} className='btn btn-warning'>
                                    <BsFillPlusCircleFill className='me-2 fs-6' />Add Priority Subject
                                </button>
                            </>
                        }
                    </Col>

                </Row>


                {
                    (filteredData.length == 0) ? <>
                        <Row>
                            <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                                <h1
                                    className='text-danger p-5'
                                    style={{ textAlign: "center" }
                                    }>

                                    No Data Found</h1>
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

                <Modal
                    size="xl"
                    aria-labelledby="contained-modal-title-vcenter"
                    centered
                    show={showModal}
                >

                    <Modal.Header>
                        <Col xs={12} sm={12} md={9} lg={9} xl={9} xxl={9}>
                            <Modal.Title> {initialValues?.isEdit === true ? "Edit " : "Add "} Priority Subjects </Modal.Title>
                        </Col>
                        <Col xs={12} sm={12} md={3} lg={3} xl={3} xxl={3} className='d-flex justify-content-end'>
                            <Button type="submit" className='me-2'> {initialValues?.isEdit ? "Update " : "Save "}</Button>
                            <Button variant="danger" onClick={() => { setshowModal(false); }} > Close </Button>
                        </Col>
                        {/* <Col xs={12} sm={12} md={3} lg={3} xl={3} xxl={3}>
                            <Button type="submit">
                                {initialValues?.isEdit ? "Update " : "Save "}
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
                        </Col> */}
                    </Modal.Header>

                    <Modal.Body>
                        <Container className='outer-page-content-container-big-large-withoutstyle'>
                            <Formik
                                initialValues={initialValues}
                                enableReinitialize={true}
                                validationSchema={Yup.object().shape({
                                    csTxnId: Yup.mixed().required(`ID is mandatory`),
                                    itemId: Yup.mixed().required(`Item is mandatory`),
                                    deptId: Yup.mixed().required(`Department is mandatory`),
                                    subItemId: Yup.mixed().required(`Sub-Item is mandatory`),
                                    priorityItemDesc: Yup.mixed().required(`Priority Subject Description is mandatory`),
                                    gistProposal: Yup.mixed().required(`Gist of the Proposal is mandatory`),
                                    status: Yup.mixed().required(`Status is mandatory`),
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
                                        <>
                                            <Row className="mb-3">
                                                {/* <Col xs={12} sm={12} md={4} lg={4} xl={4} xxl={4} className='mb-2'>
                                                <label className='fw-6' htmlFor="csTxnId">
                                                    ID:<span className="text-danger">*</span>
                                                </label>
                                                <Field
                                                    type="text"
                                                    name="csTxnId"
                                                    value={values?.csTxnId}
                                                    className="form-control"
                                                    // maxLength={10}
                                                    onChange={(e) => {
                                                        handleChange(e);
                                                    }}
                                                    disabled
                                                />
                                                {touched.csTxnId && errors.csTxnId && (
                                                    <small className="text-danger form-text">
                                                        {errors.csTxnId}
                                                    </small>
                                                )}
                                            </Col> */}

                                                <Col xs={12} sm={12} md={4} lg={4} xl={4} xxl={4} className='mb-2'>
                                                    <label className='fw-6' htmlFor="itemId">
                                                        Item :<span className="text-danger">*</span>
                                                    </label>

                                                    <Field name="itemId">
                                                        {({ field, form }) => (
                                                            <Form.Select
                                                                {...field}
                                                                onChange={(e) => {
                                                                    setFieldValue("itemId", e.target.value)
                                                                }}
                                                                disabled={initialValues?.isEdit}
                                                            >
                                                                <option value="">--Select--</option>
                                                                {filters?.map((option, i) => (
                                                                    <option key={i} value={option?.itemName}>{option?.itemName + ' - ' + option?.itemDescription}</option>
                                                                ))}
                                                            </Form.Select>
                                                        )}
                                                    </Field>
                                                    {touched.itemId && errors.itemId && <small className="text-danger form-text">{errors.itemId}</small>}
                                                    {/* <Field
                                                    type="text"
                                                    name="itemId"
                                                    value={values?.itemId}
                                                    className="form-control"
                                                    // maxLength={10}
                                                    onChange={(e) => {
                                                        handleChange(e);
                                                    }}
                                                />
                                                {touched.itemId && errors.itemId && (
                                                    <small className="text-danger form-text">
                                                        {errors.itemId}
                                                    </small>
                                                )} */}
                                                </Col>
                                                {(values?.isEdit) ?
                                                    <Col xs={12} sm={12} md={4} lg={4} xl={4} xxl={4} className='mb-2'>
                                                        <label className='fw-6' htmlFor='deptId'>Department :<span className="text-danger">*</span></label>
                                                        <Field name="deptId">
                                                            {({ field, form }) => (
                                                                <Form.Select
                                                                    disabled={(departments.length == 1 || initialValues?.isEdit)}
                                                                    {...field}
                                                                    onChange={(e) => {
                                                                        setFieldValue("deptId", e.target.value)
                                                                    }}
                                                                >
                                                                    <option value="">--Select--</option>
                                                                    {departments?.map((option, i) => (
                                                                        <option key={i} value={option?.deptId}>{option?.descriptionLong}</option>
                                                                    ))}
                                                                </Form.Select>
                                                            )}
                                                        </Field>
                                                        {touched.deptId && errors.deptId && <small className="text-danger form-text">{errors.deptId}</small>}
                                                    </Col>
                                                    :
                                                    <Col xs={12} sm={12} md={4} lg={4} xl={4} xxl={4} className='mb-2'>
                                                        <label className="fw-bold" htmlFor="deptId">
                                                            Department :<span className="text-danger">*</span>
                                                        </label>
                                                        <Field name="deptId">
                                                            {({ field, form }) => (
                                                                <Select
                                                                    name="deptId"
                                                                    id="deptId"
                                                                    isMulti={true}
                                                                    closeMenuOnSelect={false}
                                                                    placeholder={'Select...'}
                                                                    options={departments}
                                                                    getOptionValue={option => option.deptId}
                                                                    getOptionLabel={option => option.descriptionLong}
                                                                    onChange={selectedOptions => {
                                                                        console.log('Selected departments:', selectedOptions);
                                                                        setFieldValue('deptId', selectedOptions);
                                                                    }}
                                                                    value={values?.deptId || []}
                                                                // disabled={initialValues?.isEdit && deptCode != 0}
                                                                />
                                                            )}
                                                        </Field>
                                                        {touched.deptId && errors.deptId && (
                                                            <small className="text-danger form-text">{errors.deptId}</small>
                                                        )}
                                                    </Col>
                                                }

                                                <Col xs={12} sm={12} md={4} lg={4} xl={4} xxl={4} className='mb-2'>
                                                    <label className='fw-6' htmlFor="subItemId">
                                                        Sub-Item:<span className="text-danger">*</span>
                                                    </label>
                                                    <Field
                                                        type="number"
                                                        name="subItemId"
                                                        value={values?.subItemId}
                                                        className="form-control"
                                                        // maxLength={10}
                                                        onChange={(e) => {
                                                            handleChange(e);
                                                        }}
                                                    // disabled={initialValues?.isEdit && deptCode != 0}
                                                    />
                                                    {touched.subItemId && errors.subItemId && (
                                                        <small className="text-danger form-text">
                                                            {errors.subItemId}
                                                        </small>
                                                    )}
                                                </Col>
                                            </Row>

                                            <Row className='mb-3'>
                                                {
                                                    values.isEdit &&
                                                    <Col xs={12} sm={12} md={4} lg={4} xl={4} xxl={4} className='mb-2'>
                                                        <label className='fw-6' htmlFor="subItemIdAdd">
                                                            Sub-Item Additional:
                                                        </label>
                                                        <Field
                                                            type="text"
                                                            name="subItemIdAdd"
                                                            value={values?.subItemIdAdd}
                                                            className="form-control"
                                                            // maxLength={10}
                                                            onChange={(e) => {
                                                                handleChange(e);
                                                            }}
                                                        // disabled={initialValues?.isEdit && deptCode != 0}
                                                        />
                                                        {touched.subItemIdAdd && errors.subItemIdAdd && (
                                                            <small className="text-danger form-text">
                                                                {errors.subItemIdAdd}
                                                            </small>
                                                        )}
                                                    </Col>
                                                }
                                            </Row>

                                            <Row className='mb-3'>
                                                <Col xs={12} sm={12} md={6} lg={6} xl={6} xxl={6} className='mb-2'>
                                                    <label className='fw-6' htmlFor="priorityItemDesc">
                                                        Priority Subject {remaininCharacters(MORE_DETAILS_OF_WORK_LENGTH, values?.priorityItemDesc)} :<span className="text-danger">*</span>
                                                    </label>
                                                    <Form.Control as="textarea" rows={3}
                                                        name="priorityItemDesc"
                                                        value={values?.priorityItemDesc}
                                                        className="form-control"
                                                        // maxLength={10}
                                                        onChange={(e) => {
                                                            handleChange(e);
                                                        }}
                                                    // disabled={initialValues?.isEdit && deptCode != 0}
                                                    />
                                                    {touched.priorityItemDesc && errors.priorityItemDesc && (
                                                        <small className="text-danger form-text">
                                                            {errors.priorityItemDesc}
                                                        </small>
                                                    )}
                                                </Col>

                                                <Col xs={12} sm={12} md={6} lg={6} xl={6} xxl={6} className='mb-2'>
                                                    <label className='fw-6' htmlFor="gistProposal">
                                                        Gist of the Proposal {remaininCharacters(MORE_DETAILS_OF_WORK_LENGTH, values?.gistProposal)} :<span className="text-danger">*</span>
                                                    </label>
                                                    <Form.Control as="textarea" rows={3}
                                                        name="gistProposal"
                                                        value={values?.gistProposal}
                                                        className="form-control"
                                                        // maxLength={10}
                                                        onChange={(e) => {
                                                            handleChange(e);
                                                        }}
                                                    // disabled={initialValues?.isEdit && deptCode != 0}
                                                    />
                                                    {touched.gistProposal && errors.gistProposal && (
                                                        <small className="text-danger form-text">
                                                            {errors.gistProposal}
                                                        </small>
                                                    )}
                                                </Col>
                                            </Row>

                                            <Row className='mb-3'>
                                                <Col xs={12} sm={12} md={4} lg={4} xl={4} xxl={4} className='mb-2'>
                                                    <label className='fw-6' htmlFor='status'>

                                                        Status :
                                                        <span className="text-danger">*</span></label>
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

                                                <Col xs={12} sm={12} md={4} lg={4} xl={4} xxl={4} className='mb-2'>
                                                    <label className='fw-6' htmlFor="efileNo">
                                                        e-File No:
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
                                            </Row>

                                            <Row className='mb-3'>
                                                <Col xs={12} sm={12} md={6} lg={6} xl={6} xxl={6} className='mb-2'>
                                                    <label className='fw-6' htmlFor="actionTaken">
                                                        Status of the Action Taken {remaininCharacters(MORE_DETAILS_OF_WORK_LENGTH, values?.actionTaken)} :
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
                                                        <small className="text-danger form-text">  {errors.actionTaken}</small>
                                                    )}
                                                </Col>

                                                <Col xs={12} sm={12} md={6} lg={6} xl={6} xxl={6} className='mb-2'>
                                                    <label className='fw-6' htmlFor="remarks">
                                                        Remarks {remaininCharacters(DETAILS_OF_WORK_LENGTH, values?.remarks)}  :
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

                                            <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12} className="d-flex justify-content-end">
                                                <Button type="submit" size='sm' className='me-2'>
                                                    {values?.isEdit ? "Update " : "Save "}
                                                </Button>
                                                <Button size='sm' variant="danger"
                                                    onClick={() => {
                                                        setshowModal(false);
                                                    }}
                                                >
                                                    Cancel
                                                </Button>
                                            </Col>

                                        </>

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
                            <Modal.Title>
                                {modalHeading}
                            </Modal.Title>
                        </Col>
                        <Col xs={12} sm={12} md={1} lg={1} xl={1} xxl={1} className='text-end'>
                            <Button
                                type="button"
                                variant="danger"
                                onClick={() => {
                                    setUpdateHistoryModal(false);
                                }}
                            >
                                Close
                            </Button>

                        </Col>

                    </Modal.Header>


                    <Modal.Body>
                        <Container

                            className='outer-page-content-container-big-large-withoutstyle'>
                            {
                                updateHistoryData?.length > 0 ?
                                    <Col xs={12}
                                        sm={12} md={12}

                                        lg={12}
                                        xl={12} xxl={12}>
                                        <REGTable
                                            columns={updateHistoryColumns}
                                            data={updateHistoryData}
                                            pagination={true}
                                            paginationPerPage="10"
                                            persistTableHead={true}
                                        />
                                    </Col>
                                    :
                                    <Col xs={12}

                                        sm={12} md={12} lg={12} xl={12}

                                        xxl={12}>
                                        <h5 style={{ textAlign: 'center' }}>There is No History Available For Priority Subjects</h5>
                                    </Col>}
                            <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12} className="my-3 text-end">
                                <Button
                                    type="button" size='sm'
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
            <ConfirmationModal show={show} message="Are you sure want to proceed?" cancel={() => setShow(false)}
                confirm={() => {
                    // onClickDeleteData()
                }}
            />

            <Row style={{ marginBottom: '1em' }}></Row>

        </>

    )
}
export default SchemeMasterSimple;
