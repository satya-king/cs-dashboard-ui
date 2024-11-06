import { Field, Formik } from 'formik';
import { DELETE_ICON, DETAILS_OF_WORK_LENGTH, DeleteConfirmationPopupWithIcon, EDIT_ICON, OnlyNumbers, VIEW_ICON, dateFormatStringWithoutTimeStamp, isValidNameWithSpecialCharacters, isValidNumberWithZero, remaininCharacters, showNotification } from '../CommonServices/commonFunctions';
import FormHeader from '../../Components/Header/FormHeader';
import { Button, Col, Container, Form, Modal, OverlayTrigger, Row, Tooltip } from 'react-bootstrap';
import { BiPlusCircle } from 'react-icons/bi';
import masterService from '../CommonServices/masterService';
import StickyRowTopStrip from '../../Components/utils/StickyRowTopStrip';
import REGTable from '../Tables/RegularTable';
import * as Yup from 'yup';
import { MdClose } from 'react-icons/md';
import React, { useEffect, useState } from 'react';
import { FiFilter } from 'react-icons/fi';

const ItemSixBileteralIssuesMaster = (props) => {
    const [bileteralIssuesList, setBileteralIssuesList] = useState([]);
    const [showModal, setshowModal] = useState(false);
    const [csTxIdData, setCsTxnId] = useState("");
    const [deptListForItemSixMst, setDeptListForItemSixMst] = useState([])
    const [departments, setDepartments] = useState([]);
    const [deptFilters, setDeptFilters] = useState('')
    const [filteredData, setFilteredData] = useState([]);
    const [dept, setDept] = useState('all');
    const [statusList, setStatusList] = useState([])
    const [status, setStatus] = useState('all');
    const deptCode = localStorage.getItem("deptCode")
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
        data?.map(x => {
            if (!departmentFilters.includes(x?.deptId))
                departmentFilters.push(x?.deptId)
        })
        setDeptFilters(departmentFilters)
    }

    const sortData = (dept,statusData) => {
      
        if (dept == 'all' && statusData == 'all') {
            setFilteredData(bileteralIssuesList)
        }
        else if (dept == 'all') {
            setFilteredData(bileteralIssuesList?.filter(x => x.status == statusData))
        }
        else if (statusData == 'all') {
            setFilteredData(bileteralIssuesList?.filter(x => x.deptId == dept))
        } else {
            setFilteredData(bileteralIssuesList?.filter(x => x.deptId == dept).filter(x => x.status == statusData))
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
        masterService.getUpdatedHistoryDetails(csTxnId, 6).then(res => {
            setUpdateHistoryData(res?.data)
            setModalHeading(heading)
        }
        )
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
                }}>{value}</div>
            ),
        },
        {
            Header: 'Updated On',
            accessor: originalRow => dateFormatStringWithoutTimeStamp(originalRow?.deletedOn) || "-",
            Cell: ({ cell: { value } }) => (
                < div className="text-center">{value}
                </div>),
        }, {

            Header: 'Issues',
            accessor: 'issue',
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
                            <Tooltip
                                id={`tooltip-${value}`}
                            >
                                {value}
                            </Tooltip>}

                    >
                        <div
                            className="d-flex align-items-center">
                            {displayDescription || '-'} </div>

                    </OverlayTrigger>
                );
            },

        }, {

            Header: 'Summary',
            accessor: 'summary',
            width: 180,
            Cell: ({ cell: { value } }) => {
                const words = value ? value?.split(' ') : [];

                const shortDescription = words?.slice(0, 2).join(' ');

                const displayDescription = words?.length > 3 ? `${shortDescription}...` :
                    shortDescription;

                return (
                    <OverlayTrigger placement="right"

                        width='10rem'
                        overlay={

                            <Tooltip id={`tooltip-${value}`}>
                                {value} </Tooltip>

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
            Header: 'Next Steps',

            accessor: 'nextSteps',
            width: 180,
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
                            <Tooltip
                                id={`tooltip-${value}`}>
                                {value}

                            </Tooltip>
                        }
                    >
                        <div
                            className="d-flex align-items-center">
                            {displayDescription ||
                                '-'}
                        </div>
                    </OverlayTrigger>);

            },
        },
        {
            Header: 'Whether Action is Completed',
            accessor: 'status',
            Cell: ({ cell: { value } }) => (
                < div
                    className="">
                    <b>
                        {value == 0 ? "Not Started" :
                            value == 1 ?
                                "Work in progress" : value == 9 ? "Completed" : value}
                    </b>
                </div>
            ),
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
                        overlay={
                            <Tooltip id={`tooltip-${value}`}> {value}
                            </Tooltip>


                        }
                    >
                        <div
                            className="d-flex align-items-center">
                            {displayDescription || '-'}
                        </div>

                    </OverlayTrigger>);

            },
        }, {
       
            Header: 'Remarks',

            accessor: 'remarks',
            width: 180,
            Cell: ({ cell: { value } }) => {
                const words = value ?
                 value?.split(' ') : [];
                const shortDescription = words?.slice(0, 2).join(' ');

                const displayDescription = words?.length > 3 ?
                 `${shortDescription}...` : 
                shortDescription;

                return (
                    <OverlayTrigger   placement="right"
                      

                        width='10rem'
                        overlay={
                            <Tooltip 
                            id={`tooltip-${value}`}
                            >
                                {value
                                }
                            </Tooltip>
                        }
                    >
                        <div
                            className="d-flex align-items-center">
                            {displayDescription ||
                                '-'}
                        </div></OverlayTrigger>
                    
                ); }, }, ];
           
       

       
   

    const [initialValues, setInitialValues] = useState(
        {
        isEdit: false,
        deptId: '',

        itemId: '',
        subItemId: '',

        subItemIdAdd: '',

        summary: '',
        issue: '',
        nextSteps: '',
        remarks: '',
        actionTaken: '',
    })


    const columns = [
        {
            id: "S.No",
            Header: () => <div 
            style={{ textAlign: "center" }}>S.No</div>,
            Footer: '',
            accessor: (originalRow, index) => index + 1,
            Cell: ({ cell: { value } }) => (
            < div style={
                { textAlign: "center" }}>{value}</div>
            )
        },
        {
            id: "Department",
            Header: () => <div style={{ textAlign: "center" }}>Department</div>,
            Footer: '',
            accessor: (originalRow, index) => originalRow?.deptId,
            Cell: ({ cell: { value } }) => (< div style={{ textAlign: "left" }}>
                {getDeptNameById(value)}</div>)
        },
        {
            id: "Item Id",
            Header: () => <div style={{ textAlign: "center" }}>Item Name</div>,
            Footer: '',
            accessor: (originalRow, index) => originalRow?.itemId,
            Cell: ({ cell: { value } }) => (< div style={
                { textAlign: "left" }}>{value}</div>)
        },
        {
            id: "Issue",
            Header: () => <div style={{ textAlign: "center" }}>Issue</div>,
            Footer: '',
            accessor: (originalRow, index) => originalRow?.issue,
            Cell: ({ cell: { value } }) => (
                < div style={{ textAlign: "left" }}>{value}</div>)
        },
        {
            id: "Summary",
            Header: () => <div style={{ textAlign: "left" }}>Summary</div>,
            Footer: '',
            accessor: (originalRow, index) => originalRow?.summary,
            Cell: ({ cell: { value } }) => (< div style={{ textAlign: "left" }}>{value}
            </div>)
        },

        {
            id: "Next Steps",
            Header: () => <div style={{ textAlign: "left" }}>Next Steps</div>,
            Footer: '',
            accessor: (originalRow, index) => originalRow?.nextSteps,
            Cell: ({ cell: { value } }) => (< div style={{ textAlign: "left" }}>{value}</div>

            )
        },
        {
            Header: 'Status',
            accessor: 'status',
            Cell: ({ cell: { value } }) => (< div className="">
                {value == 0 ? "Not Started" : value == 1 ? "Work in progress" :
                    value == 9 ? "Completed" : value}
            </div>),
        },

        {
            id: 'Action',
            Header: () => (<div style={{ textAlign: "center" }}>Action</div>),
            accessor: (originalRow, index) =>
                <div style={{ textAlign: "center" }}>

                    <EDIT_ICON size="20" className="text-primary" onClick={() => {
                        onEditClick(originalRow)
                        setCsTxnId(originalRow?.csTxnId)

                    }}
                    />
                    {/* <DeleteConfirmationPopupWithIcon component={<><DELETE_ICON size="20" className="text-danger" /></>} confirm={() => {
                        onClickDeleteData(originalRow?.csTxnId)
                    }} /> */}

                </div>,
            button: true,
        },
        {
            id: "View",
            Header: () => <div style={{ textAlign: "center" }}>
                View</div>,

            accessor: (originalRow, index) => (
                <div style={{ textAlign: "center" }
                }>
                    <VIEW_ICON
                        size="20"
                        className="text-primary"
                        onClick={() => {
                            getUpdatedHistoryDetails(originalRow?.csTxnId, originalRow?.priorityItemDesc)
                            setUpdateHistoryModal(true);
                        }
                        }
                    />
                </div>),

            button: true,
        }]


    const getBileteralIssuesList = () => {
        masterService.getBileratalIssuesItemSixMst().then(res => {
            setBileteralIssuesList(res?.data)
            console.log('getdata == > ', res?.data);
            getFilters(res?.data)
            if (deptCode == 0)
                sortDataLoaded(dept, res?.data)
            else
                sortDataLoaded(deptCode, res?.data)
        })
    }

    const getDeptListForItemSixMst = () => {
        masterService.getDeptListMaster().then(res => {
            setDeptListForItemSixMst(res?.data)
        })
    }
    const getDeptNameById = (id) => {
        return deptListForItemSixMst?.filter(x => x?.deptId == id)[0]?.descriptionLong || 0
    }

    const getStatusList = (itemId) => {
        setStatusList(1)
    }

    useEffect(() => {
        getBileteralIssuesList();
        getDeptListForItemSixMst();
        getDeptListMaster();
    }, [])

    const OnClickSave = (values) => {
        if (values?.isEdit) {
            console.log("AlliEdit-----------------", csTxIdData)
            masterService.updateBileratalIssuesItemSixMst(csTxIdData, values).then(res => {
                if (res?.data?.status === 'success') {
                    showNotification('success', res?.data?.message)
                    getBileteralIssuesList();
                    setshowModal(false)
                }
                else if (res?.data?.status === 'error') {
                    showNotification("error", res?.data?.message)
                }
            })
        }
        else {
            masterService.saveBileratalIssuesItemSixMst(values).then(res => {
                if (res?.data?.status === 'success') {
                    showNotification('success', res?.data?.message)
                    getBileteralIssuesList();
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
            subItemIdAdd: '',
            summary: '',
            issue: '',
            nextSteps: '',
            remarks: '',
            actionTaken: '',
            status: '',
            isEdit: false,

        })
        setshowModal(true);
    }

    const onEditClick = (originalRow) => {
        setInitialValues({
            ...initialValues,
            deptId: originalRow?.deptId,
            itemId: originalRow?.itemId,
            status: originalRow?.status,
            subItemId: originalRow?.subItemId,
            subItemIdAdd: originalRow?.subItemIdAdd,
            summary: originalRow?.summary,
            issue: originalRow?.issue,
            nextSteps: originalRow?.nextSteps,
            remarks: originalRow?.remarks,
            actionTaken: originalRow?.actionTaken,
            isEdit: true,

        })
        getStatusList(originalRow?.itemId)
        setshowModal(true)
    }

    const onClickDeleteData = (csTxId) => {
        masterService.deleteBileratalIssuesItemSixMst(csTxId).then(res => {
            if (res?.data?.status === 'success') {
                showNotification("success", res.data.message)
                getBileteralIssuesList();
            }
            else {
                showNotification("error", res.data.message)
            }
        })
    }

    return (
        <>
            <div>
                <FormHeader
                    formHeading=""></FormHeader>
                <Container fluid className='outer-page-content-container-big-large-withoutstyle'>
                    <Row className='mb-4'>
                        <Col xs={12} sm={12} md={12}
                            lg={12} xl={12} xxl={12} className="page-titlespacing mb-0 ">
                            <div className="inner-herbpage-service-title-menu m-0">
                                <h1 className=''>Follow-up action on Bilateral Issues with Telangana Master

                                </h1>
                            </div>
                        </Col>
                    </Row>
                </Container>
                <Container
                    className="outer-page-content-container-big-large">
                    <StickyRowTopStrip />
                    <Row className="m-2 mb-2">
                        <Col xs={12} sm={12} md={4} lg={6}
                            xl={6} xxl={6}>
                            <Col xs={12} sm={12} md={10} lg={10} xl={10}
                                xxl={10}>
                                <label class="fw-bold" htmlFor="filter2"> Department:

                                </label>
                                <select
                                    className="form-control"
                                    name='filter2'
                                    onChange={e => {
                                        sortData(e.target.value, status)
                                        setDept(e.target.value);
                                        setStatus('all')
                                    }}
                                    disabled={departments.length == 1}
                                >
                                    {departments.length == 1 ? <><option value='all'>
                                        {departments.filter(x => x?.deptId == deptCode)[0]?.descriptionLong}</option>
                                    </> : <><option value='all'>ALL</option></>}
                                    {
                                        departments
                                            .filter(x => deptFilters.includes(x?.deptId))
                                            .map(x => <>
                                                <option value={x?.deptId}>{x?.descriptionLong}</option>
                                            </>)
                                    }
                                </select>
                            </Col>
                        </Col>
                        <Col xs={12} sm={12} md={4} lg={6} xl={6} xxl={6}
                            style={{ textAlign: 'right' }} >
                            <Col xs={12} sm={12} md={4} lg={12} xl={12}
                                xxl={12} style={{ textAlign: 'right' }} >
                                {
                                    deptCode == 0 ? <>
                                        <Button size='sm' variant="primary" onClick={() => {
                                            onClickAdd()
                                        }}> <BiPlusCircle />Add
                                        </Button>&nbsp;
                                    </> : <>
                                    </>
                                }
                            </Col>  </Col>

                    </Row>
                   

                    <Row>
                    <Col xs={5} sm={5} md={5} lg={12} xl={12} xxl={12} className="mb-2 d-flex justify-content-end">
                        <label className='mt-2'>
                            <b> <FiFilter size={18} />&nbsp;&nbsp;Status: </b>
                        </label>
                        <div className='mx-2'>
                        <select className={"form-control"}  value={status}
                                onChange={
                                    (e) => {
                                        sortData(dept, e.target.value)
                                        setStatus(e.target.value)
                                        
                                    }
                                }>
                                <option value="all">All</option>
                                <option value="0">Not Started</option>
                                <option value="1">Work in progress</option>
                                <option value="9">Completed</option>
                            </select >
                        </div>
                    </Col>
                </Row>


                    <Row
                        className="mt-2">
                        <Col xs={12} sm={12} md={9} lg={9} xl={9}
                            xxl={9}></Col>
                        <div >
                            <Col xs={12} sm={12} md={12} lg={12} xl={12}
                                xxl={12}>
                                {
                                    (filteredData.length == 0) ? <>
                                        <Row>
                                            <Col xs={12} sm={12} md={12} lg={12}
                                                xl={12} xxl={12}>
                                                <h1 className='text-danger p-5' style={{ textAlign: "center" }}>No Data Found

                                                </h1>
                                            </Col>  </Row>

                                    </> :
                                        <>
                                            <REGTable
                                                columns={columns}
                                                data={filteredData}

                                                persistTableHead={true}
                                                enableStickyHeader={true}
                                            /> </>

                                }
                            </Col> </div>

                    </Row>
                    <Modal size="xl" aria-labelledby="contained-modal-title-vcenter"

                        centered
                        show={showModal}
                    >
                        <Modal.Header>
                            <Modal.Title>{initialValues?.isEdit ? "Edit" : "Add"}
                            </Modal.Title>
                        </Modal.Header>
                        <Modal.Body>
                            <Container>
                                <Formik initialValues={initialValues} enableReinitialize={true}

                                    validationSchema={
                                        Yup.object().shape({
                                            deptId: Yup.number().nullable()
                                            .required("Required"),
                                            issue: Yup.string().nullable()
                                            .required("Required"),
                                            summary: Yup.string().nullable().required('Required'),
                                            nextSteps: Yup.string().nullable()
                                            .required("Required"),
                                            remarks: Yup.string().nullable().required("Required"),
                                            actionTaken: Yup.string().nullable()
                                            .required("Required"),
                                        }
                                        )}

                                    onSubmit={(values, { resetForm }) => {

                                        OnClickSave(values);
                                    }
                                    } >

                                    {({ errors, handleSubmit, touched,
                                        values, setFieldValue, handleChange, setValues }) => (
                                        <form noValidate onSubmit={handleSubmit}
                                        >
                                            <Row className='m-3'>
                                                <Col xs={12} sm={12} md={4} lg={4}
                                                    xl={4} xxl={4}>
                                                    <label htmlFor="deptId"><b>Department:</b>
                                                        <span className="text-danger">*</span></label>
                                                    <Field name="deptId">
                                                        {({ field, form }) => (
                                                            <Form.Select
                                                                {...field}
                                                                onChange={(e) => {
                                                                    handleChange(e)
                                                                }}  >

                                                                <option value="">Select</option>
                                                                {deptListForItemSixMst?.map((option, i) => (
                                                                    <option key={i} value={option?.deptId}>
                                                                        {option?.descriptionLong}
                                                                        </option>
                                                                ))
                                                                }
                                                            </Form.Select>
                                                        )}
                                                    </Field>
                                                    {touched.deptId && errors.deptId &&
                                                        <small className="text-danger form-text">{errors.deptId}</small>}

                                                </Col>

                                                <Col xs={12} sm={12} md={4} lg={4} xl={4}
                                                    xxl={4}>
                                                    <label htmlFor="itemId"><b>Item:</b>
                                                        <span className="text-danger">*</span>
                                                    </label>
                                                    <Field name="itemId">
                                                        {({ field, form }) => (
                                                            <Form.Select
                                                                {...field}
                                                                onChange={(e) => {
                                                                  
                                                                    handleChange(e)
                                                                    getStatusList(e.target.value)
                                                                }} >
                                                           
                                                                <option value="">Select

                                                                </option>
                                                                <option value="6A"> 6A </option>
                                                                <option value="6B"> 6B </option>

                                                            </Form.Select>
                                                        )}
                                                    </Field>
                                                    {touched.itemId &&
                                                        errors.itemId && <small className="text-danger form-text">{errors.itemId}</small>}

                                                </Col>
                                                <Col xs={12} sm={12} md={4} lg={4} xl={4} xxl={4}>
                                                    <label htmlFor='subItemId'><b>Sub Item Id:</b>
                                                        <span className="text-danger">*

                                                        </span>
                                                    </label>
                                                    <Field
                                                        type="text"
                                                        name="subItemId"
                                                        value={values?.subItemId}
                                                        className="form-control"

                                                        onChange={(e) => {
                                                            if (isValidNumberWithZero(e.target.value)) {
                                                                handleChange(e)
                                                            }
                                                        }
                                                        }

                                                    />
                                                    {touched.subItemId && errors.subItemId &&
                                                        <small className="text-danger form-text">
                                                            {errors.subItemId}</small>}

                                                </Col>
                                            </Row>
                                            <Row className='m-3'>
                                                <Col xs={12} sm={12}
                                                    md={4} lg={4} xl={4} xxl={4}>
                                                    <label htmlFor="subItemIdAdd">
                                                        <b>Sub Item Id Add:</b>
                                                        <span className="text-danger">*

                                                        </span>
                                                    </label>
                                                    <Field
                                                        type="text"
                                                        name="subItemIdAdd"
                                                        value={values?.subItemIdAdd}
                                                        className="form-control"

                                                        onChange={(e) => {
                                                            handleChange(e);
                                                        }
                                                        } />

                                                    {touched.subItemIdAdd && errors.subItemIdAdd && (
                                                        <small className="text-danger form-text">  {errors.subItemIdAdd} </small>
                                                    )} </Col>

                                            </Row>
                                            <Row
                                                className='m-3'>
                                                <Col xs={12} sm={12} md={12} lg={12}
                                                    xl={12} xxl={12}>
                                                    <label><b>Issue{remaininCharacters(DETAILS_OF_WORK_LENGTH, values?.issue)} :
                                                    </b><span className="text-danger">*</span></label>
                                                    <Field as="textarea" name="issue" value={values?.issue}
                                                        className="form-control" maxLength={DETAILS_OF_WORK_LENGTH} />
                                                    {touched.issue && errors.issue && <small
                                                        className="text-danger form-text">
                                                        {errors.issue}</small>
                                                    }
                                                </Col>
                                            </Row>
                                            <Row
                                                className='m-3'>
                                                <Col xs={12} sm={12} md={12} lg={12} xl={12}
                                                    xxl={12}>
                                                    <label><b>Summary{remaininCharacters(DETAILS_OF_WORK_LENGTH, values?.summary)} :</b>
                                                        <span className="text-danger">*</span>
                                                    </label>
                                                    <Field as="textarea"
                                                        name="summary" value={values?.summary}
                                                        className="form-control"
                                                        maxLength={DETAILS_OF_WORK_LENGTH} />
                                                    {touched.summary && errors.summary &&
                                                        <small className="text-danger form-text">
                                                            {errors.summary}</small>}
                                                </Col>
                                            </Row>
                                            <Row className='m-3'>
                                                <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                                                    <label><b>Next Steps{remaininCharacters(DETAILS_OF_WORK_LENGTH, values?.nextSteps)} :</b>
                                                        <span className="text-danger">*</span></label>
                                                    <Field as="textarea" name="nextSteps" value={values?.nextSteps}
                                                        className="form-control" maxLength={DETAILS_OF_WORK_LENGTH} />
                                                    {touched.nextSteps && errors.nextSteps && <small
                                                        className="text-danger form-text">
                                                        {errors.nextSteps}</small>
                                                    }
                                                </Col> </Row>


                                            <Row className='m-3'>
                                                <Col xs={12} sm={12} md={4} lg={4}
                                                    xl={4} xxl={4}>
                                                    <label htmlFor="status"><b>Status:</b>
                                                        <span className="text-danger">*</span>
                                                    </label>
                                                    <Field name="status">
                                                        {({ field, form }) => (
                                                            <Form.Select
                                                                {...field}
                                                                disabled={statusList.length == 0}
                                                                onChange={(e) => {
                                                                    const { name, value } = e.target
                                                                    handleChange(e)
                                                                }
                                                                }
                                                            >
                                                                <option value="">--Select--</option>
                                                                <option value="0">Not Started</option>
                                                                <option value="1">Work in progress</option>
                                                                <option value="9">Completed</option>
                                                            </Form.Select>
                                                        )}
                                                    </Field>
                                                    {touched.status && errors.status &&
                                                        <small className="text-danger form-text">{errors.status}</small>}

                                                </Col>
                                            </Row>
                                            <Row className='m-3'>
                                                <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                                                    <label><b>Remarks{remaininCharacters(DETAILS_OF_WORK_LENGTH, values?.remarks)} :</b><span
                                                        className="text-danger">*</span></label>
                                                    <Field as="textarea" name="remarks" value={values?.remarks}
                                                        className="form-control" maxLength={DETAILS_OF_WORK_LENGTH}
                                                    />
                                                    {touched.remarks && errors.remarks &&
                                                        <small className="text-danger form-text">
                                                            {errors.remarks}</small>}
                                                </Col>
                                            </Row>
                                            <Row className='m-3'>
                                                <Col xs={12} sm={12}
                                                    md={12} lg={12} xl={12} xxl={12}>
                                                    <label><b>Action Taken{remaininCharacters(DETAILS_OF_WORK_LENGTH, values?.actionTaken)} :</b><span className="text-danger">*</span></label>
                                                    <Field as="textarea" name="actionTaken"
                                                        value={values?.actionTaken}
                                                        className="form-control" maxLength={DETAILS_OF_WORK_LENGTH} />
                                                    {touched.actionTaken && errors.actionTaken && <small
                                                        className="text-danger form-text">
                                                        {errors.actionTaken}</small>}
                                                </Col>  </Row>



                                            <Row>
                                                <Col xs={12} sm={12} md={8} lg={8} xl={8}
                                                    xxl={8}>
                                                </Col>

                                                <Col xs={12} sm={12} md={4} lg={4} xl={4} xxl={4}
                                                    className='justify content- items-end'>
                                                    <Button type='submit'>{values?.isEdit ? "Update " : "Save "}</Button>
                                                    &nbsp; &nbsp;
                                                    <Button type='button' variant='warning'
                                                        onClick={() => { setshowModal(false) }}>Cancel</Button>
                                                </Col>
                                            </Row>
                                        </form>
                                    )
                                    } </Formik>  </Container>




                        </Modal.Body>
                    </Modal>

                    <Modal
                        size="xl"
                        aria-labelledby="contained-modal-title-vcenter"
                        centered
                        show={updateHistoryModal} >


                        <Modal.Header>
                            <Col xs={12} sm={12} md={11}
                                lg={11} xl={11} xxl={11}>
                                <Modal.Title>
                                    Change History
                                </Modal.Title>
                            </Col>
                            <Col xs={12} sm={12} md={1} lg={1} xl={1}
                                xxl={1} className='text-end'>
                                <Button
                                    type="button"
                                    variant="secondary"
                                    onClick={() => {
                                        setUpdateHistoryModal(false);
                                    }}
                                >
                                    <MdClose />
                                </Button>
                            </Col>       </Modal.Header>

                        <Modal.Body>
                            <Container
                                className='outer-page-content-container-big-large-withoutstyle'
                            >
                                {
                                    updateHistoryData?.length > 0 ?
                                        <Col xs={12}
                                            sm={12} md={12}
                                            lg={12} xl={12} xxl={12}>
                                            <REGTable
                                                columns={updateHistoryColumns

                                                }
                                                data={updateHistoryData}
                                                pagination={true}

                                                paginationPerPage="10"
                                                persistTableHead={true}
                                            />
                                        </Col>
                                        :
                                        <Col xs={12} sm={12} md={12}
                                            lg={12} xl={12}
                                            xxl={12}>
                                            <h5 style={{ textAlign: 'center' }}>
                                                There is No History Available For Priority Subjects</h5>
                                        </Col>}
                                <Col xs={12} sm={12} md={12} lg={12}
                                    xl={12}
                                    xxl={12} className="my-3 text-end">
                                    <Button
                                        type="button"
                                        size='sm'
                                        variant="warning"
                                        onClick={() => {
                                            setUpdateHistoryModal(false

                                            );
                                        }
                                        }
                                    >
                                        Cancel
                                    </Button> </Col> </Container>


                        </Modal.Body>
                    </Modal>

                </Container>
            </div> </>

    )
}

export default ItemSixBileteralIssuesMaster
