import { Field, Formik } from 'formik';
import React, { useEffect, useState } from 'react';
import { Button, Col, Container, Form, Modal, OverlayTrigger, Row, Tooltip } from 'react-bootstrap';
import { BiPlusCircle } from 'react-icons/bi';
import * as Yup from 'yup';
import masterService from '../CommonServices/masterService';
import StickyRowTopStrip from '../../Components/utils/StickyRowTopStrip';
import { DELETE_ICON, DETAILS_OF_WORK_LENGTH, DeleteConfirmationPopupWithIcon, EDIT_ICON, MORE_DETAILS_OF_WORK_LENGTH, OnlyNumbers, VIEW_ICON, changeDateFormatForUpdatedOn, dateFormatStringWithoutTimeStamp, isValidNameWithSpecialCharacters, isValidNumberWithZero, remaininCharacters, showNotification } from '../CommonServices/commonFunctions';
import FormHeader from '../../Components/Header/FormHeader';
import REGTable from '../Tables/RegularTable';
import { MdClose } from 'react-icons/md';
import { FiFilter } from 'react-icons/fi';
import ConfirmationModal from '../CommonServices/ConfirmationDialog';
import { BsFillPlusCircleFill } from 'react-icons/bs';

const ItemSevenEducatInstitMaster = ({ historyItemId, isHistoryModal, historyDeptCode, fromDate, toDate }) => {
    const [show, setShow] = useState(false);
    const [educatInstituteList, setEducatInstituteList] = useState([]);
    const [showModal, setshowModal] = useState(false);
    const [csTxIdData, setCsTxnId] = useState("");
    const [deptListForItemSixMst, setDeptListForItemSixMst] = useState([])
    const [statusList, setStatusList] = useState([])
    const [departments, setDepartments] = useState([]);
    const [deptFilters, setDeptFilters] = useState('')
    const [filteredData, setFilteredData] = useState([]);
    const [dept, setDept] = useState('all');
    const [statusVar, setStatusVar] = useState('all');
    const [stateFilters, setstateFilters] = useState([]);
    const deptCode = localStorage.getItem("deptCode")
    const isDeptUser = deptCode == 0
    const [hiddenColumns, setHiddenColumns] = useState(isDeptUser ? [] : ["Delete"])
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
    const getFilters = (data) => {
        let departmentFilters = [];
        data.map(x => {
            if (!departmentFilters.includes(x?.deptId))
                departmentFilters.push(x?.deptId)
        })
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
            setFilteredData(educatInstituteList)
        }
        else if (dept == 'all') {
            setFilteredData(educatInstituteList?.filter(x => x.statusDesc == stak))
        }
        else if (stak == 'all') {
            setFilteredData(educatInstituteList?.filter(x => x.deptId == dept))
        }
        else {
            setFilteredData(educatInstituteList?.filter(x => x.deptId == dept).filter(x => x.statusDesc == stak))
        }
    }

    const sortDataLoaded = (dept, data) => {
        if (dept == 'all') {
            setFilteredData(data)
        } else {
            setFilteredData(data?.filter(x => x.deptId == dept))
        }
    }

    const [updateHistoryModal, setUpdateHistoryModal] = useState(false);
    const [updateHistoryData, setUpdateHistoryData] = useState([]);
    const [modalHeading, setModalHeading] = useState('');
    const getUpdatedHistoryDetails = (csTxnId, heading) => {
        masterService.getUpdatedHistoryDetails(csTxnId, 7).then(res => {
            setUpdateHistoryData(res?.data)
            setModalHeading(heading)
        })
    }

    const updateHistoryColumns = [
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
            Header: 'Updated On',
            accessor: originalRow => dateFormatStringWithoutTimeStamp(originalRow?.deletedOn) || "-",
            Cell: ({ cell: { value } }) => (
                < div className="text-center">{value
                }</div>),
        },
        {
            Header: 'Status of the Action Taken',

            accessor: 'actionTaken',
            width: 180,
            Cell: ({ cell: { value } }) => {
                const words = value ? value?.split(' ') :
                    [];

                const shortDescription = words?.slice(0, 2).join(' ');

                const displayDescription = words?.length > 6 ? `${shortDescription}...` :
                    shortDescription;

                return (
                    <OverlayTrigger
                        placement="right"
                        width='10rem'
                        overlay={<Tooltip id={`tooltip-${value}`} > {value} </Tooltip>}
                    >
                        <div className="d-flex align-items-center">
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
                const displayDescription = words?.length > 6 ?
                    `${shortDescription}...` :
                    shortDescription;

                return (

                    <OverlayTrigger

                        placement="right"
                        width='10rem'

                        overlay={
                            <Tooltip
                                id={`tooltip-${value}`}> {value}

                            </Tooltip>
                        }
                    >
                        <div
                            className="d-flex align-items-center">
                            {displayDescription
                                || '-'
                            }
                        </div>
                    </OverlayTrigger>);
            },


        },
        {
            Header: "Whether Action is Completed",
            accessor: 'status',
            Cell: ({ cell: { value } }) => (
                < div className="">
                    <b>
                        {value == 0 ? "Not Started" :
                            value == 1 ?
                                "Work in progress" : value == 9 ? "Completed" :
                                    value}
                    </b>
                </div>),
        },


    ];

    const [initialValues, setInitialValues] = useState({
        isEdit: false,
        deptId: '',
        itemId: '',
        subItemId: '',
        subItemAdd: '',
        subItemName: '',
        apReOrgIssue: '',
        currentStatus: '',
        statusId: '',
    })

    const columns = [
        {
            id: "S.No",
            width: "5%",
            Header: () => <div style={{ textAlign: "center" }}>S.No</div>,
            Footer: '',
            accessor: (originalRow, index) => index + 1,
            Cell: ({ cell: { value } }) => (< div style={{ textAlign: "center" }}>{value}</div>)
        },
        {
            id: "Department",
            width: "8%",
            Header: () => <div style={{ textAlign: "center" }}>Department</div>,
            Footer: '',
            accessor: (originalRow, index) => originalRow?.deptId,
            Cell: ({ cell: { value } }) => (< div style={{ textAlign: "left" }}>{getDeptNameById(value)}</div>)
        },
        {
            id: "ItemId",
            width: "5%",
            Header: () => <div style={{ textAlign: "center" }}>ItemId</div>,
            Footer: '',
            accessor: (originalRow, index) => originalRow?.itemId,
            Cell: ({ cell: { value } }) => (< div style={{ textAlign: "center" }}>{value}</div>)
        },
        {
            id: "SubItemId",
            width: "7%",
            Header: () => <div style={{ textAlign: "center" }}>SubItemId</div>,
            Footer: '',
            accessor: (originalRow, index) => originalRow?.subItemId,
            Cell: ({ cell: { value } }) => (< div style={{ textAlign: "center" }}>{value}</div>)
        },

        {
            id: "SubItemId Add",
            width: "7%",
            Header: () => <div style={{ textAlign: "center" }}>SubItemId Add</div>,
            Footer: '',
            accessor: (originalRow, index) => originalRow?.subItemAdd,
            Cell: ({ cell: { value } }) => (< div style={{ textAlign: "center" }}>{value || '-'}</div>)
        },
        {
            id: "SubItemName",
            width: "8%",
            Header: () => <div style={{ textAlign: "left" }}>SubItem Name</div>,
            Footer: '',
            accessor: (originalRow, index) => originalRow?.subItemName,
            Cell: ({ cell: { value } }) => (< div style={{ textAlign: "left" }}>{value || '-'}</div>)
        },
        {
            id: "Ap ReOrg Issue",
            width: "10%",
            Header: () => <div style={{ textAlign: "left" }}>Ap ReOrg Issue</div>,
            Footer: '',
            accessor: (originalRow, index) => originalRow?.apReOrgIssue,
            Cell: ({ cell: { value } }) => (< div style={{ textAlign: "left" }}>{value}</div>)
        },
        {
            id: "Current Status",
            width: "20%",
            Header: () => <div style={{ textAlign: "left" }}>Current Status</div>,
            Footer: '',
            accessor: (originalRow, index) => originalRow?.currentStatus,
            Cell: ({ cell: { value } }) => (< div style={{ textAlign: "left" }}>{value}</div>)
        },
        {
            id: "Status",
            width: "10%",
            Header: () => <div style={{ textAlign: "left" }}>Status</div>,
            Footer: '',
            accessor: (originalRow, index) => originalRow?.statusDesc,
            Cell: ({ cell: { value } }) => (< div style={{ textAlign: "left" }}>{value}</div>)
        },
        {
            Header: 'Last Update On',
            width: "10%",
            accessor: 'updatedOn',
            Cell: ({ cell: { value } }) => (< div className="">
                {changeDateFormatForUpdatedOn(value)}
            </div>),
        },
        {
            id: "View",
            width: "5%",
            Header: () => <div style={{ textAlign: "center" }}>View</div>,

            accessor: (originalRow, index) => (
                <div style={{ textAlign: "center" }}>
                    <VIEW_ICON
                        size="20"
                        className="text-primary"
                        onClick={() => {
                            getUpdatedHistoryDetails(
                                originalRow?.cxTxnId, originalRow?.apReOrgIssue)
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
                    id: 'Edit',
                    width: "5%",
                    Header: () => (<div style={{ textAlign: "center" }}>Edit</div>),
                    accessor: (originalRow, index) =>
                        <div style={{ textAlign: "center" }}>

                            <EDIT_ICON size="20" className="text-success"

                                onClick={() => {
                                    onEditClick(originalRow)
                                    setCsTxnId(originalRow?.cxTxnId)
                                    console.log("Alli++++++++++++++++++++===", originalRow?.csTxnId)
                                }} />


                        </div>,
                    button: true,
                },
                {
                    id: 'Delete',
                    width: "5%",
                    Header: () => (<div style={{ textAlign: "center" }}>Delete</div>),
                    accessor: (originalRow, index) =>
                        <div style={{ textAlign: "center" }}>

                            <DeleteConfirmationPopupWithIcon component={<>
                                <DELETE_ICON size="20" className="text-danger" /></>}

                                confirm={() => {
                                    onClickDeleteData(originalRow?.cxTxnId)
                                }} />


                        </div>,
                    button: true,
                },
            ]
        )
    ]


    const getDeptNameById = (id) => {
        return deptListForItemSixMst?.filter(x => x?.deptId == id)[0]?.descriptionLong || 0
    }


    const geteducatInstituteList = () => {
        if (isHistoryModal) {
            masterService.getItemChangeHistory(historyItemId, historyDeptCode, fromDate, toDate).then(res => {
                setEducatInstituteList(res?.data)
                console.log('getdata', res?.data);
                getFilters(res?.data)
                if (deptCode == 0)
                    sortDataLoaded(dept, res?.data)
                else
                    sortDataLoaded(deptCode, res?.data)
            })
        } else {
            masterService.getEducationalInstitItemSevenMst().then(res => {
                setEducatInstituteList(res?.data)
                console.log('getdata', res?.data);
                getFilters(res?.data)
                if (deptCode == 0)
                    sortDataLoaded(dept, res?.data)
                else
                    sortDataLoaded(deptCode, res?.data)
            })
        }

    }

    const getDeptListForItemSixMst = () => {
        masterService.getDeptListMaster().then(res => {
            setDeptListForItemSixMst(res?.data)
        })
    }
    const getStatusList = (itemId) => {

        masterService.getStatusMstByItemIdSeven(itemId).then(res => {
            setStatusList(res?.data)
        })
    }
    useEffect(() => {
        geteducatInstituteList();
        getDeptListForItemSixMst();
        getDeptListMaster();
    }, [])

    const OnClickSave = (values) => {
        if (values?.isEdit) {
            console.log("AlliEdit-----------------", csTxIdData)
            masterService.updateEducationalInstitItemSevenMst(csTxIdData, values).then(res => {
                if (res?.data?.status === 'success') {
                    showNotification('success', res?.data?.message)
                    geteducatInstituteList();
                    setshowModal(false)
                }
                else if (res?.data?.status === 'error') {
                    showNotification("error", res?.data?.message)
                }
            })
        }
        else {
            masterService.saveEducationalInstitItemSevenMst(values).then(res => {
                console.log("Alekya------------------", values)
                if (res?.data?.status === 'success') {
                    showNotification('success', res?.data?.message)
                    geteducatInstituteList();
                    setshowModal(false)
                }
                else if (res?.data?.status === 'error') {
                    showNotification("error", res?.data?.message)
                }
            })
        }

    }

    const onClickAdd = () => {
        setInitialValues({
            ...initialValues,
            deptId: '',
            itemId: '',
            subItemId: '',
            subItemAdd: '',
            subItemName: '',
            apReOrgIssue: '',
            currentStatus: '',
            statusId: '',
            isEdit: false,

        })
        setshowModal(true);
    }

    const onEditClick = (originalRow) => {
        setInitialValues({
            ...initialValues,
            deptId: originalRow?.deptId,
            itemId: originalRow?.itemId,
            subItemId: originalRow?.subItemId,
            subItemAdd: originalRow?.subItemAdd,
            subItemName: originalRow?.subItemName,
            apReOrgIssue: originalRow?.apReOrgIssue,
            currentStatus: originalRow?.currentStatus,
            statusId: originalRow?.statusId,
            isEdit: true,

        })
        getStatusList(originalRow?.itemId)
        setshowModal(true)
    }

    const onClickDeleteData = (csTxId) => {
        masterService.deleteEducationalInstitItemSevenMst(csTxId).then(res => {
            if (res?.data?.status === 'success') {
                showNotification("success", res.data.message)
                geteducatInstituteList();
            }
            else {
                showNotification("error", res.data.message)
            }
        })
    }

    return (
        <>
            <div>
                {
                    isHistoryModal ? <>

                    </> : <>
                        <FormHeader />
                        <Container fluid className='outer-page-content-container-big-large-withoutstyle'>
                            <Row className='mb-5'>
                                <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12} className="page-titlespacing mb-0 ">
                                    <div className="inner-herbpage-service-title-menu m-0">
                                        <h1 className=''>AP Reorg Act on Educational Institutions & Infrastructure Projects Master</h1>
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
                    <Row className="mb-2">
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
                                {departments.length == 1 ? <><option value='all'>{departments.filter(x => x?.deptId == deptCode)[0]?.descriptionLong}</option></> : <><option value='all'>ALL</option></>}
                                {
                                    departments
                                        .filter(x => deptFilters.includes(x?.deptId))
                                        .map(x => <>
                                            <option value={x?.deptId}>{x?.descriptionLong}</option>
                                        </>)
                                }
                            </select>
                        </Col>
                        <Col xs={12} sm={12} md={12} lg={2} xl={2} xxl={2}> </Col>

                        <Col xs={12} sm={12} md={6} lg={6} xl={6} xxl={6} className='mt-4 d-flex justify-content-end'>
                            <label className='mt-2 fw-6'> <FiFilter size={18} />&nbsp;&nbsp;Status:</label>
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
                                    <option value="Not started">Not Started</option>
                                    <option value="Work in progress">Work in progress</option>
                                    <option value="Started">Started</option>
                                    <option value="Not resolved">Not resolved</option>
                                </select >
                            </div>
                            {
                                isHistoryModal ? <>

                                </> : <>
                                    <Button
                                        variant="warning"
                                        onClick={() => {
                                            onClickAdd()
                                        }}> <BsFillPlusCircleFill />Add
                                    </Button>&nbsp;
                                </>
                            }
                        </Col>
                    </Row>

                    <Row className="mt-2">
                        <div >
                            {
                                (filteredData.length == 0) ? <>
                                    <Row>
                                        <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                                            <h1 className='text-danger p-5' style={{ textAlign: "center" }}>No Data Found</h1>
                                        </Col>
                                    </Row>
                                </> : <>

                                    <REGTable

                                        columns={columns

                                        }
                                        data={filteredData}
                                        persistTableHead={true

                                        }
                                        enableStickyHeader={true}
                                        hiddenColumns={hiddenColumns}
                                    /> </>

                            }
                        </div>
                    </Row>

                    <Modal size="xl"
                        aria-labelledby="contained-modal-title-vcenter"
                        centered
                        show={showModal}>
                        <Modal.Header>
                            <Modal.Title>{initialValues?.isEdit ?
                                "Edit" : "Add"}
                            </Modal.Title>
                        </Modal.Header>
                        <Modal.Body>
                            <Container>
                                <Formik
                                    initialValues={initialValues}
                                    enableReinitialize={true}
                                    validationSchema={
                                        Yup.object().shape({
                                            deptId: Yup.number().nullable().required("Required"),

                                            itemId: Yup.string().nullable().required("Required"),
                                            subItemId: Yup.string().nullable().required('Required'),
                                            subItemAdd: Yup.string().nullable().required('Required'),

                                            subItemName: Yup.string().nullable().required("Required"),
                                            apReOrgIssue: Yup.string().nullable().required("Required"),

                                            currentStatus: Yup.string().nullable().required("Required"),
                                            statusId: Yup.string().nullable().required("Required"),
                                        })}

                                    onSubmit={(values, { resetForm }) => {

                                        OnClickSave(values);
                                    }}
                                >
                                    {({ errors,
                                        handleSubmit, touched, values,
                                        setFieldValue, handleChange, setValues }
                                    ) => (
                                        <form noValidate
                                            onSubmit={handleSubmit}
                                        >
                                            <Row className='m-6'>
                                                <Col xs={12} sm={12}
                                                    md={5} lg={5} xl={5} xxl={5}>
                                                    <label htmlFor="deptId"><b>Department:</b>
                                                        <span className="text-danger">*</span>
                                                    </label>
                                                    <Field name="deptId">
                                                        {({ field, form }) => (
                                                            <Form.Select
                                                                {...field}
                                                                disabled={(departments.length == 1 || initialValues?.isEdit)}
                                                                onChange={(e) => {
                                                                    const { name, value } = e.target
                                                                    handleChange(e)
                                                                }}
                                                            >
                                                                <option value="">Select</option>
                                                                {deptListForItemSixMst?.map((option, i) => (
                                                                    <option key={i} value={option?.deptId}>
                                                                        {option?.descriptionLong}</option>
                                                                ))}
                                                            </Form.Select>
                                                        )}
                                                    </Field>
                                                    {touched.deptId && errors.deptId &&
                                                        <small className="text-danger form-text">
                                                            {errors.deptId}</small>}

                                                </Col>
                                                <Col xs={12} sm={12} md={5} lg={5} xl={5}
                                                    xxl={5}>
                                                    <label htmlFor="itemId"><b>Item:</b>
                                                        <span className="text-danger">*</span>
                                                    </label>
                                                    <Field name="itemId">
                                                        {({ field, form }) => (
                                                            <Form.Select
                                                                {...field}
                                                                onChange={(e) => {
                                                                    const { name, value } = e.target
                                                                    handleChange(e)
                                                                    getStatusList(e.target.value)
                                                                }}
                                                            >
                                                                <option value="">Select</option>
                                                                <option value="7A"> 7A </option>
                                                                <option value="7B"> 7B </option>

                                                            </Form.Select>
                                                        )}
                                                    </Field>
                                                    {touched.itemId && errors.itemId && <small className="text-danger form-text">{errors.itemId}</small>}

                                                </Col>
                                                <Col xs={12} sm={12} md={5} lg={5} xl={5} xxl={5}>
                                                    <label htmlFor='subItemId'><b>Sub Item Id:</b> <span className="text-danger">*</span></label>
                                                    <Field
                                                        type="text"
                                                        name="subItemId"
                                                        value={values?.subItemId}
                                                        className="form-control"

                                                        onChange={(e) => {
                                                            if (isValidNumberWithZero(e.target.value)) {
                                                                handleChange(e)
                                                            }
                                                        }}

                                                    />
                                                    {touched.subItemId && errors.subItemId && <small className="text-danger form-text">{errors.subItemId}</small>}

                                                </Col>
                                            </Row>
                                            <Row className='m-6'>
                                                <Col xs={12} sm={12} md={5} lg={5} xl={5} xxl={5}>
                                                    <label htmlFor="subItemAdd">
                                                        <b>Sub Item Id Add:</b> <span className="text-danger">*</span>
                                                    </label>
                                                    <Field
                                                        type="text"
                                                        name="subItemAdd"
                                                        value={values?.subItemAdd}
                                                        className="form-control"
                                                        // maxLength={5}
                                                        onChange={(e) => {
                                                            handleChange(e);
                                                        }}
                                                    />
                                                    {touched.subItemAdd && errors.subItemAdd && (
                                                        <small className="text-danger form-text">
                                                            {errors.subItemAdd}
                                                        </small>
                                                    )}
                                                </Col>
                                                <Col xs={12} sm={12} md={5} lg={5} xl={5} xxl={5}>
                                                    <label htmlFor="subItemName">
                                                        <b>Sub Item Name:</b><span className="text-danger">*</span>
                                                    </label>
                                                    <Field
                                                        type="text"
                                                        name="subItemName"
                                                        value={values?.subItemName}
                                                        className="form-control"
                                                        maxLength={100}
                                                        onChange={(e) => {
                                                            handleChange(e);
                                                        }}
                                                    />
                                                    {touched.subItemName && errors.subItemName && (
                                                        <small className="text-danger form-text">
                                                            {errors.subItemName}
                                                        </small>
                                                    )}
                                                </Col>
                                                <Col xs={12} sm={12} md={5} lg={5} xl={5} xxl={5}>
                                                    <label htmlFor="statusId"><b>Status:</b> <span className="text-danger">*</span></label>
                                                    <Field name="statusId">
                                                        {({ field, form }) => (
                                                            <Form.Select
                                                                {...field}
                                                                disabled={statusList.length == 0}
                                                                onChange={(e) => {
                                                                    const { name, value } = e.target
                                                                    handleChange(e)
                                                                }}
                                                            >
                                                                <option value="">Select</option>
                                                                {statusList?.map((option, i) => (
                                                                    <option key={i} value={option?.statusId}>{option?.statusDesc}</option>
                                                                ))}
                                                            </Form.Select>
                                                        )}
                                                    </Field>
                                                    {touched.statusId && errors.statusId && <small className="text-danger form-text">{errors.statusId}</small>}

                                                </Col>
                                            </Row>
                                            <Row className='m-6'>
                                                <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                                                    <label><b>Ap Re Org Issue{remaininCharacters(DETAILS_OF_WORK_LENGTH, values?.apReOrgIssue)} :</b><span className="text-danger">*</span></label>
                                                    <Field as="textarea" name="apReOrgIssue" value={values?.apReOrgIssue}
                                                        className="form-control" maxLength={DETAILS_OF_WORK_LENGTH} />
                                                    {touched.apReOrgIssue && errors.apReOrgIssue && <small className="text-danger form-text">
                                                        {errors.apReOrgIssue}</small>}
                                                </Col>
                                            </Row>
                                            <Row className='m-6'>
                                                <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                                                    <label><b>Current Status{remaininCharacters(MORE_DETAILS_OF_WORK_LENGTH, values?.currentStatus)} :</b><span className="text-danger">*</span></label>
                                                    <Field as="textarea" name="currentStatus" value={values?.currentStatus}
                                                        className="form-control" maxLength={MORE_DETAILS_OF_WORK_LENGTH} />
                                                    {touched.currentStatus && errors.currentStatus && <small className="text-danger form-text">
                                                        {errors.currentStatus}</small>}
                                                </Col>

                                            </Row>



                                            <Row>
                                                <Col xs={12} sm={12} md={8} lg={8} xl={8} xxl={8}>
                                                </Col>

                                                <Col xs={12} sm={12} md={5} lg={5} xl={5} xxl={5} className='justify content- items-end'>
                                                    <Button type='submit'>{values?.isEdit ? "Update " : "Save "}</Button> &nbsp; &nbsp;
                                                    <Button type='button' variant='warning'
                                                        onClick={() => {
                                                            setshowModal(false);
                                                            setStatusList([])
                                                        }}>Cancel</Button>
                                                </Col>
                                            </Row>
                                        </form>
                                    )}
                                </Formik>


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
                            <Col xs={12}
                                sm={12} md={11} lg={11} xl={11}
                                xxl={11}
                            >
                                <Modal.Title
                                >
                                    Change History
                                </Modal.Title>
                            </Col>
                            <Col xs={12} sm={12} md={1}
                                lg={1} xl={1} xxl={1} className='text-end'
                            >
                                <Button
                                    type="button"
                                    variant="danger"
                                    onClick={() => {
                                        setUpdateHistoryModal(false);
                                    }
                                    }
                                >
                                    Close</Button>

                            </Col>
                        </Modal.Header>
                        <Modal.Body>
                            <Container
                                className='outer-page-content-container-big-large-withoutstyle'
                            >
                                {
                                    updateHistoryData?.length > 0 ?
                                        <Col xs={12} sm={12} md={12} lg={12} xl={12}
                                            xxl={12}>
                                            <REGTable
                                                columns={updateHistoryColumns

                                                }
                                                data={updateHistoryData}
                                                pagination={true}
                                                paginationPerPage="5"
                                                persistTableHead={true

                                                }
                                            />
                                        </Col>
                                        :
                                        <Col xs={12} sm={12} md={12} lg={12}
                                            xl={12} xxl={12}>
                                            <h5 style={{ textAlign: 'center' }
                                            }>There is No History Available For Priority Subjects</h5>
                                        </Col>}
                                <Col xs={12} sm={12} md={12} lg={12} xl={12}
                                    xxl={12} className="my-6 text-end">
                                    <Button
                                        type="button" size='sm'
                                        variant="warning"
                                        onClick={() => {
                                            setUpdateHistoryModal(false);
                                        }}
                                    >
                                        Cancel
                                    </Button>
                                </Col> </Container>

                        </Modal.Body> </Modal>


                </Container>
            </div> </>

    )
}

export default ItemSevenEducatInstitMaster
