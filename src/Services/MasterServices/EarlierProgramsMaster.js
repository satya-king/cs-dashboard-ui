import { DatePicker } from 'antd';
import { Field, Formik } from 'formik';
import React, { useEffect, useState } from 'react';
import { Button, Col, Container, Form, Modal, OverlayTrigger, Row, Tooltip } from "react-bootstrap";
import { BsFillPlusCircleFill } from 'react-icons/bs';
import { MdClose } from 'react-icons/md';
import * as Yup from 'yup';
import FormHeader from '../../Components/Header/FormHeader';
import StickyRowTopStrip from '../../Components/utils/StickyRowTopStrip';
import ConfirmationModal from '../CommonServices/ConfirmationDialog';
import { changeDateFormatForUpdatedOn, dateFormatStringWithoutTimeStamp, DETAILS_OF_WORK_LENGTH, EDIT_ICON, MORE_DETAILS_OF_WORK_LENGTH, remaininCharacters, showNotification, VIEW_ICON } from '../CommonServices/commonFunctions';
import masterService from '../CommonServices/masterService';
import REGTable from '../Tables/RegularTable';
import { FiFilter } from 'react-icons/fi';


const EarlierProgramsMaster = (props) => {
    const [show, setShow] = useState(false);
    const [showModal, setshowModal] = useState(false);
    const [cancelIndex, setCancelIndex] = useState('')
    const [earlierData, setEarlierData] = useState([])
    const [earlyMaxId, setEarlyMaxId] = useState('')
    const [row, setRow] = useState('')
    const [departments, setDepartments] = useState([]);
    const [deptFilters, setDeptFilters] = useState('')
    const [filteredData, setFilteredData] = useState([]);
    const [statusVar, setStatusVar] = useState('all');
    const [dept, setDept] = useState('all');
    const [stateFilters, setstateFilters] = useState([]);
    const [updateHistoryModal, setUpdateHistoryModal] = useState(false);
    const [updateHistoryData, setUpdateHistoryData] = useState([]);
    const [modalHeading, setModalHeading] = useState('');
    const getUpdatedHistoryDetails = (csTxnId, heading) => {
        masterService.getUpdatedHistoryDetails(csTxnId, 3).then(res => {
            setUpdateHistoryData(res?.data)
            setModalHeading(heading)
        })
    }


    const updateHistoryColumns = [
        {
            id: "S.No",
            Header: () => <div style={
                { textAlign: "center" }}>S.No</div>,

            Footer: "",
            accessor: (originalRow, index) => index + 1,
            Cell: ({ cell: { value } }) => (
                <div style={
                    { textAlign: "center" }}>
                    {value}</div>
            ),
        },
        {
            Header: 'Updated On',
            accessor: originalRow => dateFormatStringWithoutTimeStamp(originalRow?.deletedOn) || "-",
            Cell: ({ cell: { value } }) => (
                < div
                    className="text-center">{value}</div>),
        },
        // {
        //     Header: 'Justification',
        //     accessor: 'actionTaken',
        //     width: 180,
        //     Cell: ({ cell: { value } }) => {

        //         const words = value ? value?.split(' ') : [];

        //         const shortDescription = words?.slice(0, 2).join(' ');

        //         const displayDescription = words?.length > 3 ? `${shortDescription}...` : 
        //shortDescription;

        //         return (
        //             <OverlayTrigger
        //                 placement="right"

        //                 width='10rem'
        //                 overlay={
        //                     <Tooltip 
        //id={`tooltip-${value}`}>
        //                         {value}
        //                     </Tooltip>
        //                 }
        //             >
        //                 <div 
        //className="d-flex align-items-center">

        //                     {displayDescription || '-'}
        //                 </div>
        //             </OverlayTrigger> ); },
        //        
        //    
        // },
        // {
        //     Header: 'Remarks',
        //     accessor: 'remarks',

        //     width: 180,
        //     Cell: ({ cell: { value } }) => {
        //         const words = value ? value?.split(' ') : [];

        //         const shortDescription = words?.slice(0, 2).join(' ');

        //         const displayDescription = words?.length > 3 ?
        // `${shortDescription}...` : shortDescription;

        //         return (
        //             <OverlayTrigger
        //                 placement="right"
        //                 width='10rem'
        //                 overlay={
        //                     <Tooltip 
        //id={`tooltip-${value}`}>
        //                         {value}
        //                     </Tooltip>
        //                 }
        //             >
        //                 <div 
        //className="d-flex align-items-center">
        //                     {displayDescription
        // ||
        // '-'}
        //                 </div>
        //             </OverlayTrigger>
        //         );
        //     }
        //,
        // },
        {
            Header: 'Whether Action is Completed',
            accessor: 'status',
            Cell: ({ cell: { value } }) => (
                < div className="">
                    <b>
                        {value == 0 ? "Not Started" : value == 1 ?
                            "Work in progress" : value == 9 ? "Completed" :
                                value}
                    </b> </div>),

        },
        // {
        //     Header: 'e-File No',
        //     accessor: 'efileNo',
        //     Cell: ({ value }) => <div style={{ textAlign: 'center' }}>{value === "" ? "-" : value}</div>
        // },
    ];

    const deptCode = localStorage.getItem("deptCode")


    const [initialValues, setInitialValues] = useState({
        csTxnId: earlyMaxId,
        startDate: '',
        remarks: '',
        deptRemarks: '',
        efileNo: '',
        schemeNamedReviewStatus: '',
        revisedSchemeName: '',
        status: '',
        conseq: '',
        justification: '',
        operationalCost: '',
        targetPop: '',
        programeName: '',
        deptId: "",
        briefDetOfProg: "",
        isEdit: false,
    });
    const columns = [
        {
            id: "S.No",
            Header: () => <div style={{ textAlign: "center" }}>S.No</div>,

            Footer: "",
            accessor: (originalRow, index) => index + 1,
            Cell: ({ cell: { value } }) => (
                <div style={{ textAlign: "center" }}>
                    {value}</div>
            ),
        },
        {
            Header: 'Department',
            accessor: 'deptId',
            Cell: ({ cell: { value } }) => (< div className="">
                <b>
                    {departments?.filter(x => x.deptId == value)[0]?.descriptionLong || "-"}
                </b>
            </div>),
        },
        {
            id: "Name of the Program",
            Header: () => <div style={
                { textAlign: "center" }}>Name of the Program
            </div>,
            Footer: "",
            accessor: (originalRow, index) => originalRow?.programeName,
            Cell: ({ cell: { value } }) => (
                <div style={{ textAlign: "left" }
                }>
                    {value}</div>
            ),
        },
        {
            id: "Start Date",
            Header: () => <div style={{ textAlign: "center" }}>
                Start Date</div>,

            Footer: "",
            accessor: (originalRow, index) => originalRow?.startDate,
            Cell: ({ cell: { value } }) => (
                <div style={{ textAlign: "center" }
                }>{value}</div>
            ),
        },

        {
            id: "Operational Cost Per Year",
            Header: () => <div
                style={{ textAlign: "center" }}>Operational Cost Per Year
            </div>,

            Footer: "",
            accessor: (originalRow, index) => originalRow?.operationalCost,
            Cell: ({ cell: { value } }) => (
                <div style={{ textAlign: "right" }}>
                    {(value)} </div>
            ),
        },
        {
            Header: 'Brief Details of Programme',
            accessor: 'briefDetOfProg',
            width: 180,
            Footer: "",
            Cell: ({ cell: { value } }) => {
                const words = value ? value?.split(' ') : [];
                const shortDescription = words?.slice(0, 5).join(' ');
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
        // {
        //     id: "Justification",
        //     Header: () => <div style={{ textAlign: "center" }}>Justification</div>,

        //     Footer: "",
        //     accessor: (originalRow, index) => originalRow?.justification,
        //     Cell: ({ cell: { value } }) => (
        //         <div style={{ textAlign: "left" }}>{(value)}</div>

        //     ),
        // },

        // {
        //     id: "Justification",
        //     Header: () => <div style={{ textAlign: "center" }}>Justification</div>,
        //     accessor: row => row?.justification,
        //     Cell: ({ row, value }) => {
        //         let temp = ''
        //         temp = value
        //         return <div style={{ textAlign: 'left', minWidth: "190px" }}>
        //             {/* {JSON.stringify(value?.reduce((i, j) => i?.lenderName + ', ' + j?.lenderName))} */}
        //             {value?.split(',').map(item => (<div>{item},</div>))}
        //         </div>
        //     }
        // },

        {
            Header: 'e-File No',
            accessor: 'efileNo',
            Cell: ({ value }) => <div style={{ textAlign: 'center' }}>{value === "" ? "-" : value}</div>
        },

        {
            Header: 'Whether Review is Completed',
            accessor: 'status',
            Cell: ({ cell: { value } }) => (< div className="">
                {value == 0 ? "Not Started" : value == 1 ? "Work in progress" : value == 9 ? "Completed" : value}
            </div>),
        },
        {
            Header: 'Review Status',
            accessor: 'schemeNamedReviewStatus',
            Cell: ({ cell: { value } }) => (< div className="">
                {value == "X" ? "scheme Discontinued" : value == "Y" ? "scheme Continued With SameName" : value == "N" ? "continued With Change Of Name" : value}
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
        {
            id: "View",
            Header: () => <div style={{ textAlign: "center" }}>View</div>,

            accessor: (originalRow, index) => (
                <div style={{ textAlign: "center" }}>
                    <VIEW_ICON
                        size="20"
                        className="text-primary"
                        onClick={() => {
                            getUpdatedHistoryDetails(originalRow?.csTxnId, originalRow?.priorityItemDesc)
                            setUpdateHistoryModal(true);
                        }}
                    />
                </div>
            ),
            button: true,
        },
    ]

    const getDeptListMaster = () => {
        if (deptCode == 0) {
            masterService.getDeptListMaster().then(res => {
                setDepartments(res.data)
            }
            )
        }
        else {
            masterService.getDeptListMasterByCode(deptCode).then(res => {
                setDepartments(res.data)
            })
        }

    }

    const getFilters = (data) => {
        let departmentFilters = [];
        data.map(x => {
            if (!departmentFilters.includes(x?.deptId)
            )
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
            setFilteredData(earlierData)
        }
        else if (dept == 'all') {
            setFilteredData(earlierData?.filter(x => x.status == stak))
        }
        else if (stak == 'all') {
            setFilteredData(earlierData?.filter(x => x.deptId == dept))
        } else {
            setFilteredData(earlierData?.filter(x => x.deptId == dept).filter(x => x.status == stak))
        }
    }


    const sortDataLoaded = (dept, data) => {
        if (dept == 'all') {
            setFilteredData(data)
        } else {
            setFilteredData(data?.filter(x => x.deptId == dept))
        }
    }

    const getEarlierData = () => {
        masterService.getEarlierMstData().then((res) => {
            setEarlierData(res?.data);
            console.log('getdata', res?.data);
            getFilters(res?.data)
            if (deptCode == 0)
                sortDataLoaded(dept, res?.data)
            else
                sortDataLoaded(deptCode, res?.data)
        });
    };
    const getEarlyMaxIdId = () => {
        masterService.getEarlierMaxIdMst().then((res) => {
            setEarlyMaxId(res?.data);
        });
    };
    useEffect(() => {
        getEarlierData()
        getEarlyMaxIdId()
        getDeptListMaster()
    }, []);

    const onClickSaveData = (values) => {
        let formData = { ...values };
        console.log('save values', values);
        if (values?.schemeNamedReviewStatus != "N") {
            formData.revisedSchemeName = ""
        }
        if (values?.isEdit) {
            masterService.updateEarlierSchemeMaster(values?.csTxnId, formData).then((res) => {
                if (res?.data?.status === "success") {
                    showNotification("success", res?.data?.message);
                    getEarlierData();
                    setshowModal(false);
                } else {
                    showNotification("warning", res?.data?.message);
                }
            });
        }
        else {
            masterService.saveEarlierMaster(formData).then((res) => {
                if (res?.data?.status === "success") {
                    showNotification("success", res?.data?.message);
                    getEarlierData()
                    setshowModal(false);
                } else {
                    showNotification("warning", res?.data?.message);
                }
            });
        }

    };
    const onAddClick = (originalRow) => {
        getEarlyMaxIdId()
        setInitialValues({
            ...initialValues,
            csTxnId: earlyMaxId,
            startDate: '',
            remarks: '',
            // deptRemarks: '',
            efileNo: '',
            schemeNamedReviewStatus: '',
            revisedSchemeName: '',
            status: '',
            // conseq: '',
            // justification: '',
            operationalCost: '',
            // targetPop: '',
            programeName: '',
            deptId: "",
            briefDetOfProg: "",
            isEdit: false,

        });
        setshowModal(true);
    };

    const onClickEditData = (originalRow) => {
        setInitialValues({
            ...initialValues,
            // csTxnId: originalRow?.csTxnId,
            // startDate: originalRow?.startDate,
            // remarks: originalRow?.remarks,
            // deptRemarks: originalRow?.deptRemarks,
            // efileNo: originalRow?.efileNo,
            // schemeNamedReviewStatus: originalRow?.schemeNamedReviewStatus,
            // revisedSchemeName: originalRow?.revisedSchemeName,
            // status: originalRow?.status,
            // conseq: originalRow?.conseq,
            // justification: originalRow?.justification,
            // operationalCost: originalRow?.operationalCost,
            // targetPop: originalRow?.targetPop,
            // programeName: originalRow?.programeName,
            // deptId: originalRow?.deptId,
            csTxnId: originalRow?.csTxnId,
            startDate: originalRow?.startDate,
            remarks: originalRow?.remarks,
            // deptRemarks: originalRow?.deptRemarks,
            efileNo: originalRow?.efileNo,
            schemeNamedReviewStatus: originalRow?.schemeNamedReviewStatus,
            revisedSchemeName: originalRow?.revisedSchemeName,
            status: originalRow?.status,
            // conseq: originalRow?.conseq,
            // justification: originalRow?.justification,
            operationalCost: originalRow?.operationalCost,
            // targetPop: originalRow?.targetPop,
            programeName: originalRow?.programeName,
            deptId: originalRow?.deptId,
            briefDetOfProg: originalRow?.briefDetOfProg,
            isEdit: true,
        });
        setshowModal(true);
    };

    const onClickDeleteData = () => {
        setShow(false)
        let array = [...earlierData]
        masterService.DeleteEarlierMaster(row?.csTxnId).then(res => {
            if (res?.data?.status === 'success') {
                showNotification("success", res.data.message)
                getEarlierData()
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
                            <h1>Review of Earlier Programs</h1>
                        </div>
                    </Col>
                </Row>
            </Container>
            <Container className="outer-page-content-container-big-large ">
                <StickyRowTopStrip />
                {/* for select boxes */}
                <Row className="m-2 mb-2">
                    <Col xs={12} sm={12} md={4} lg={6} xl={6} xxl={6}
                    >
                        <Col xs={12} sm={12} md={10} lg={10}
                            xl={10} xxl={10}>
                            <label class="fw-bold" htmlFor="filter2"> Department:

                            </label>
                            <select
                                className="form-control"
                                name='filter2'
                                onChange={e => {
                                    sortData(e.target.value, statusVar)
                                    setDept(e.target.value);
                                    setStatusVar('all')
                                }
                                }
                                disabled={departments.length == 1

                                }
                            >
                                {departments.length == 1 ? <><option value='all'>
                                    {departments.filter(x => x?.deptId == deptCode)[0]?.descriptionLong}</option></> : <><option value='all'>ALL</option></>}
                                {
                                    departments.filter(x => deptFilters.includes(x?.deptId)).map(x => <>
                                        <option value={x?.deptId}>{x?.descriptionLong}

                                        </option>
                                    </>)
                                }
                            </select> </Col>
                    </Col>
                    <Col xs={12} sm={12} md={4} lg={3} xl={3} xxl={3} style={{ textAlign: 'left', marginTop: '1.5em' }} >

                    </Col>


                    <Row>
                        <Col xs={5} sm={5} md={5} lg={12} xl={12} xxl={12} className="mb-2 d-flex justify-content-end">
                            <label className='mt-2'>
                                <b> <FiFilter size={18} />&nbsp;&nbsp;Status: </b>
                            </label>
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
                        </Col>
                    </Row>



                </Row>
                <Row>
                    <Col xs={12} sm={12} md={4} lg={9} xl={9} xxl={9}  >

                    </Col>
                    <Col xs={12} sm={12} md={12} lg={3} xl={3} xxl={3} className='d-flex justify-content-end'>
                        {
                            (deptCode == 0) && <>
                                <button onClick={() => { onAddClick() }} className='btn btn-warning'>
                                    <BsFillPlusCircleFill className='me-2 fs-6' />Add Program
                                </button>
                                {/* <Button size='sm' variant="primary" onClick={() => {
                                onAddClick()
                                }}> <BsFillPlusCircleFill className='me-2 fs-6' />&nbsp;Add Program</Button>&nbsp; */}
                            </>
                        }
                    </Col>
                </Row>



                {/* table data */}
                <Row className="mt-2">
                    <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                        <REGTable
                            columns={columns}
                            data={filteredData}
                        //pagination={true}
                        //paginationPerPage="10"
                        //persistTableHead={true}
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
                                    programeName: Yup.string().required(`Programe Name is mandatory`),
                                    deptId: Yup.mixed().required(`Department is mandatory`),
                                    //subItemId: Yup.mixed().required(`Sub-Item is mandatory`),
                                    // deptRemarks: Yup.string().required(`Description is mandatory`),
                                    // conseq: Yup.string().required(`Consequence is mandatory`),
                                    status: Yup.mixed().required(`Status is mandatory`),
                                    briefDetOfProg: Yup.string().required(`Required`),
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
                                                    Program ID:<span className="text-danger">*</span>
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
                                                {touched.csTxnId && errors.csTxnId
                                                    && (
                                                        <small className="text-danger form-text">
                                                            {errors.csTxnId}
                                                        </small>
                                                    )}
                                            </Col>
                                            {/* <Col xs={12} sm={12} 
                                            md={4} lg={4} xl={4} xxl={4}>
                                                <label class="fw-bold" 
                                                htmlFor="filter2">
                                                    Department:
                                                </label>
                                                <select
                                                    className="form-control"
                                                    name='filter2'
                                                    onChange={e => {
                                                        setFieldValue("filter2", 
                                                        e.target.value)
                                                    }}

                                                >
                                                    {
                                                        departments.filter(x => deptFilters.includes(x?.deptId)).map(x => <>
                                                            <option value={x?.deptId}>{x?.descriptionLong}
                                                            </option>
                                                        </>)
                                                    }
                                                </select>
                                            </Col> */}
                                            <Col xs={12} sm={12} md={4} lg={4}
                                                xl={4} xxl={4}>
                                                <label htmlFor="deptCodeCode">Department:
                                                    <span className="text-danger">*</span>  </label>

                                                <Field name="deptId">
                                                    {({ field, form }) => (
                                                        <Form.Select
                                                            {...field}
                                                            onChange={(e) => {

                                                                handleChange(e)

                                                            }
                                                            }
                                                            disabled={departments.length == 1}
                                                        >
                                                            <option value="">Select

                                                            </option>
                                                            {departments?.map((option, i) => (
                                                                <option key={i}
                                                                    value={option?.deptId}>{option?.deptId} - {option?.descriptionLong}
                                                                </option>
                                                            ))
                                                            }
                                                        </Form.Select>
                                                    )}
                                                </Field>
                                                {touched.deptId && errors.deptId &&
                                                    <small className="text-danger form-text">
                                                        {errors.deptId}
                                                    </small>}

                                            </Col>
                                            <Col xs={12} sm={12} md={4} lg={4}
                                                xl={4}
                                                xxl={4}>
                                                <label class="fw-bold"
                                                    htmlFor="startDate">
                                                    Start Date:
                                                </label>
                                                <Field
                                                    type="text"
                                                    name="startDate"

                                                    value={values?.startDate}
                                                    className="form-control"
                                                    maxLength={500}
                                                    onChange={(e) => {
                                                        handleChange(e);
                                                    }}
                                                />
                                                {touched.startDate &&
                                                    errors.startDate && (
                                                        <small className="text-danger form-text">
                                                            {errors.startDate}
                                                        </small>
                                                    )}
                                            </Col>

                                            <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                                                <label class="fw-bold" htmlFor="operationalCost">
                                                Program Name:{remaininCharacters(DETAILS_OF_WORK_LENGTH, values?.programeName)}
                                                </label>
                                                <Form.Control as="textarea" rows={3}
                                                    name="programeName"
                                                    value={values?.programeName}
                                                    className="form-control"
                                                     maxLength={DETAILS_OF_WORK_LENGTH}
                                                    onChange={(e) => {
                                                        handleChange(e);
                                                    }}
                                                />
                                                {touched.programeName && errors.programeName && (
                                                    <small className="text-danger form-text">
                                                        {errors.programeName}
                                                    </small>
                                                )}
                                            </Col>
                                            {/* <Col xs={12} sm={12} md={4} lg={4} xl={4} xxl={4}>
                                                <label class="fw-bold" htmlFor="targetPop">
                                                    Targeted Population:
                                                </label>
                                                <Field
                                                    type="text"
                                                    name="targetPop"
                                                    value={values?.targetPop}
                                                    className="form-control"
                                                    // maxLength={10}
                                                    onChange={(e) => {
                                                        setFieldValue("targetPop", e.target.value)
                                                    }}
                                                />
                                                {touched.targetPop && errors.targetPop && (
                                                    <small className="text-danger form-text">
                                                        {errors.targetPop}
                                                    </small>
                                                )}
                                            </Col> */}
                                            <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                                                <label class="fw-bold" htmlFor="operationalCost">
                                                Operational Cost:{remaininCharacters(DETAILS_OF_WORK_LENGTH, values?.operationalCost)}
                                                </label>
                                                <Form.Control as="textarea" rows={3}
                                                    name="operationalCost"
                                                    value={values?.operationalCost}
                                                    className="form-control"
                                                     maxLength={DETAILS_OF_WORK_LENGTH}
                                                    onChange={(e) => {
                                                        setFieldValue("operationalCost", e.target.value);
                                                    }}
                                                />
                                                {touched.operationalCost && errors.operationalCost && (
                                                    <small className="text-danger form-text">
                                                        {errors.operationalCost}
                                                    </small>
                                                )}
                                            </Col>
                                            {/* <Col xs={12} sm={12} md={4} lg={4} xl={4} xxl={4}>
                                                <label class="fw-bold" htmlFor="justification">
                                                    Justification:
                                                </label>
                                                <Field
                                                    type="text"
                                                    name="justification"
                                                    value={values?.justification}
                                                    className="form-control"
                                                    // maxLength={10}
                                                    onChange={(e) => {
                                                        setFieldValue("justification", e.target.value);
                                                    }}
                                                />
                                                {touched.justification && errors.justification && (
                                                    <small className="text-danger form-text">
                                                        {errors.justification}
                                                    </small>
                                                )}
                                            </Col>
                                            <Col xs={12} sm={12} md={4} lg={4} xl={4} xxl={4}>
                                                <label class="fw-bold" htmlFor="conseq">
                                                    Consequences:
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
                                            </Col> */}

                                            <Col xs={12} sm={12} md={4} lg={4} xl={4} xxl={4}>
                                                <label class="fw-bold" htmlFor='actionReviewstatus'>Whether Action is Completed :<span className="text-danger">*</span></label>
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
                                            <Col xs={12} sm={12} md={4} lg={4} xl={4} xxl={4}>
                                                <label class="fw-bold" htmlFor='schemeNamedReviewStatus'>Review Status:</label>
                                                <Field name="schemeNamedReviewStatus">
                                                    {({ field, form }) => (
                                                        <Form.Select
                                                            {...field}
                                                            onChange={(e) => {
                                                                setFieldValue("schemeNamedReviewStatus", e.target.value)
                                                            }}
                                                        >
                                                            <option value="">--Select--</option>
                                                            <option value="Y">Scheme Continued With Same Name</option>
                                                            <option value="N">Continued With Change Of Name</option>
                                                            <option value="X">Scheme Discontinued</option>

                                                        </Form.Select>
                                                    )}
                                                </Field>
                                                {touched.schemeNamedReviewStatus && errors.schemeNamedReviewStatus && <small className="text-danger form-text">{errors.schemeNamedReviewStatus}</small>}
                                            </Col>
                                            {
                                                values?.schemeNamedReviewStatus == 'N' &&
                                                <Col xs={12} sm={12} md={4} lg={4} xl={4} xxl={4}>
                                                    <label class="fw-bold" htmlFor="revisedSchemeName">
                                                        Revised Scheme Name:<span className="text-danger">*</span>
                                                    </label>
                                                    <Field
                                                        type="text"
                                                        name="revisedSchemeName"
                                                        value={values?.revisedSchemeName}
                                                        className="form-control"
                                                        // maxLength={10}
                                                        onChange={(e) => {
                                                            setFieldValue("revisedSchemeName", e.target.value);
                                                        }}
                                                    />
                                                    {touched.revisedSchemeName && errors.revisedSchemeName && (
                                                        <small className="text-danger form-text">
                                                            {errors.revisedSchemeName}
                                                        </small>
                                                    )}
                                                </Col>

                                            }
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
                                                <label class="fw-bold" htmlFor="briefDetOfProg">
                                                    Brief Details of Programme:{remaininCharacters(MORE_DETAILS_OF_WORK_LENGTH, values?.briefDetOfProg)}
                                                </label>
                                                <Form.Control as="textarea" rows={3}
                                                    name="briefDetOfProg"
                                                    value={values?.briefDetOfProg}
                                                    className="form-control"
                                                    maxLength={MORE_DETAILS_OF_WORK_LENGTH}
                                                    onChange={(e) => {
                                                        handleChange(e);
                                                    }}
                                                />
                                                {touched.briefDetOfProg && errors.briefDetOfProg && (
                                                    <small className="text-danger form-text">
                                                        {errors.briefDetOfProg}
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
                                                    maxLength={DETAILS_OF_WORK_LENGTH}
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
                                        <Col xs={12} sm={12} md={3}
                                            lg={3} xl={3} xxl={3} className="m-3">
                                            <Button type="submit">
                                                {values?.isEdit ? "Update " :
                                                    "Save "}
                                            </Button>
                                            &nbsp; &nbsp;
                                            &nbsp;
                                            <Button
                                                type="button"
                                                variant="warning"

                                                onClick={() => {
                                                    setshowModal(false

                                                    );
                                                }
                                                }
                                            >
                                                Cancel
                                            </Button>
                                        </Col></form>


                                )}
                            </Formik>
                        </Container></Modal.Body>

                </Modal>

                <Modal
                    size="xl"
                    aria-labelledby="contained-modal-title-vcenter"
                    centered
                    show={updateHistoryModal}
                >

                    <Modal.Header>
                        <Col xs={12} sm={12} md={11} lg={11}
                            xl={11} xxl={11}>
                            <Modal.Title>
                                Change History
                            </Modal.Title>
                        </Col>
                        <Col xs={12} sm={12} md={1} lg={1}
                            xl={1} xxl={1} className='text-end'>
                            <Button
                                type="button"
                                variant="secondary"
                                onClick={() => {

                                    setUpdateHistoryModal(false);
                                }}
                            >
                                <MdClose />  </Button>

                        </Col>
                    </Modal.Header>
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
                                    <Col xs={12} sm={12} md={12}
                                        lg={12} xl={12} xxl={12}>
                                        <h5 style={
                                            { textAlign: 'center' }}>There is No History Available For Priority Subjects</h5>
                                    </Col>}
                            <Col xs={12} sm={12}
                                md={12} lg={12} xl={12} xxl={12}
                                className="my-3 text-end">
                                <Button
                                    type="button" size='sm'
                                    variant="warning"
                                    onClick={() => {

                                        setUpdateHistoryModal(false);
                                    }
                                    }
                                >
                                    Cancel
                                </Button>
                            </Col>
                        </Container></Modal.Body>

                </Modal>

            </Container>
            <ConfirmationModal show={show}
                message="Are you sure want to proceed?" cancel={() =>
                    setShow(false)}
                confirm={() => {

                    onClickDeleteData()
                }}

            />

            <Row style={
                { marginBottom: '1em' }}>

            </Row>

        </>)


}
export default EarlierProgramsMaster;

const DatePickerField = ({ field, form, ...props }) => {
    return (
        <DatePicker
            {...field}
            {...props}
            selected={field.value ? new Date(field.value) : null}
            onChange={(date) => form.setFieldValue(field.name, date)}
            dateFormat="yyyy/MM/dd"
        />
    );
};
