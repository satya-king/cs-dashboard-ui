import { Field, Formik } from 'formik'
import React, { useEffect, useState } from 'react'
import { Button, Col, Container, Form, Modal, OverlayTrigger, Row, Tooltip } from 'react-bootstrap'
import { BsFillPlusCircleFill } from 'react-icons/bs'
import { MdClose } from 'react-icons/md'
import * as Yup from 'yup'
import FormHeader from '../../Components/Header/FormHeader'
import StickyRowTopStrip from '../../Components/utils/StickyRowTopStrip'
import { dateFormatStringWithoutTimeStamp, EDIT_ICON, isValidNumberWithZero, MORE_DETAILS_OF_WORK_LENGTH, remaininCharacters, showNotification, VIEW_ICON } from '../CommonServices/commonFunctions'
import masterService from '../CommonServices/masterService'
import REGTable from '../Tables/RegularTable'

function ItemTenMstServiceScreen() {
    const [showModal, setshowModal] = useState(false);
    const [updateHistoryModal, setUpdateHistoryModal] = useState(false);
    const [departments, setDepartments] = useState([]);
    const [filteredData, setFilteredData] = useState([]);
    const [dept, setDept] = useState(0);
    const [tenItemTypes, setTenItemTypes] = useState([]);
    // const [nineProjectTypes, setNineProjectTypes] = useState([]);
    const [itemTenTotalData, setItemTenTotalData] = useState([]);
    const [hiddenColumns, setHiddenColumns] = useState([])

    const deptCode = localStorage.getItem("deptCode")


    const [initialValues, setInitialValues] = useState({
        csTxnId: "",
        isEdit: false,
        itemId: "",
        projectTypeId: "",
        subItemId: "",
        subItemIdAdd: "",
        deptId: "",
        projectName: "",
        pppType: "",
        projectLocation: "",
        sector: "",
        implementingAgency: "",
        projectCostInCrs: "",
        completionDate: "",
        agreementSigning: "",
        projectCompletionPercent: "",
        scheduledCompletionDate: "",
        targetBiddingCompletionDate: "",
        proposedProjectTimeline: "",
        status: "",
    });




    // const getProjectTypeIdName = (projectTypeId) => {
    //     return nineProjectTypes?.filter(x => x?.projectTypeId == projectTypeId)[0]?.projectTypeName || 0

    // }
    const [updateHistoryData, setUpdateHistoryData] = useState([]);
    const [modalHeading, setModalHeading] = useState('');
    const getUpdatedHistoryDetails = (csTxnId, heading) => {
        masterService.getUpdatedHistoryDetails(csTxnId, 1).then(res => {
            setUpdateHistoryData(res?.data)
            setModalHeading(heading)
        })
    }
    const columns = React.useMemo(
        () => [
            {
                id: "S.No",
                Header: () => <div style={
                    { textAlign: "center" }}>S.No</div>,

                Footer: "",
                accessor: (originalRow, index) => index + 1,
                Cell: ({ cell: { value } }) => (
                    <div style={{ textAlign: "center" }}>
                        {value}</div>
                ),
            },

            {
                id: "ItemId",
                Header: () => <div style={{ textAlign: "center" }}>Item Name</div>,

                Footer: "",
                accessor: (originalRow, index) => originalRow?.itemId,
                Cell: ({ cell: { value } }) => (
                    <div style={{
                        textAlign: "center"

                    }}>
                        {value}</div>
                ),
            },
            // {
            //     id: "Project Type",
            //     Header: () => <div style={{ textAlign: "center" }}>Project Type</div>,

            //     Footer: "",
            //     accessor: (originalRow, index) => originalRow?.projectTypeId,
            //     Cell: ({ cell: { value } }) => (
            //         <div style={{
            //             textAlign: "center"

            //         }}>
            //             {getProjectTypeIdName(value)}</div>
            //     ),
            // },
            {
                Header: 'Department',
                accessor: 'deptId',
                Cell: ({ cell: { value } }) => (< div
                    className="">
                    <b>
                        {departments?.filter(x => x.deptId == value)[0]?.descriptionLong ||
                            "-"}
                    </b>
                </div>),
                width: '50px',
            },

            // {
            //     id: "Project Name",
            //     Header: () => <div style={
            //         { textAlign: "center" }}>Project Name</div>,
            //     Footer: "",
            //     accessor: (originalRow, index) => originalRow?.projectName,
            //     Cell: ({ cell: { value } }) => (
            //         <div style={{ textAlign: "left" }}>
            //             {value || '-'}</div>
            //     ),
            // },

            // {
            //     id: "PPP Type",
            //     Header: () => <div style={
            //         { textAlign: "center" }}>PPP Type</div>,
            //     Footer: "",
            //     accessor: (originalRow, index) => originalRow?.pppType,
            //     Cell: ({ cell: { value } }) => (
            //         <div style={{ textAlign: "left" }}>
            //             {value || '-'}</div>
            //     ),
            // },
            // {
            //     id: "Project Location",
            //     Header: () => <div style={
            //         { textAlign: "center" }}>Project Location</div>,
            //     Footer: "",
            //     accessor: (originalRow, index) => originalRow?.projectLocation,
            //     Cell: ({ cell: { value } }) => (
            //         <div style={{ textAlign: "left" }}>
            //             {value || '-'}</div>
            //     ),
            // },
            // {
            //     id: "Sector",
            //     Header: () => <div style={
            //         { textAlign: "center" }}>Sector</div>,
            //     Footer: "",
            //     accessor: (originalRow, index) => originalRow?.sector,
            //     Cell: ({ cell: { value } }) => (
            //         <div style={{ textAlign: "left" }}>
            //             {value || '-'}</div>
            //     ),
            // },
            // {
            //     id: "Implementing Agency",
            //     Header: () => <div style={
            //         { textAlign: "center" }}>Implementing Agency</div>,
            //     Footer: "",
            //     accessor: (originalRow, index) => originalRow?.implementingAgency,
            //     Cell: ({ cell: { value } }) => (
            //         <div style={{ textAlign: "left" }}>
            //             {value || '-'}</div>
            //     ),
            // },
            // {
            //     id: "Project Cost (In Crs.)",
            //     Header: () => <div style={
            //         { textAlign: "center" }}>Project Cost (In Crs.)</div>,
            //     Footer: "",
            //     accessor: (originalRow, index) => originalRow?.projectCostInCrs,
            //     Cell: ({ cell: { value } }) => (
            //         <div style={{ textAlign: "left" }}>
            //             {value || '-'}</div>
            //     ),
            // },
            // {
            //     id: "Completion Date",
            //     Header: () => <div style={
            //         { textAlign: "center" }}>Completion Date</div>,
            //     Footer: "",
            //     accessor: (originalRow, index) => originalRow?.completionDate,
            //     Cell: ({ cell: { value } }) => (
            //         <div style={{ textAlign: "left" }}>
            //             {value || '-'}</div>
            //     ),
            // },
            // {
            //     id: "Agreement Signing",
            //     Header: () => <div style={
            //         { textAlign: "center" }}>Agreement Signing</div>,
            //     Footer: "",
            //     accessor: (originalRow, index) => originalRow?.agreementSigning,
            //     Cell: ({ cell: { value } }) => (
            //         <div style={{ textAlign: "left" }}>
            //             {value || '-'}</div>
            //     ),
            // },
            // {
            //     id: "Project Completion (%)",
            //     Header: () => <div style={
            //         { textAlign: "center" }}>Project Completion (%)</div>,
            //     Footer: "",
            //     accessor: (originalRow, index) => originalRow?.projectCompletionPercent,
            //     Cell: ({ cell: { value } }) => (
            //         <div style={{ textAlign: "left" }}>
            //             {value || '-'}</div>
            //     ),
            // },
            // {
            //     id: "Scheduled Completion Date",
            //     Header: () => <div style={
            //         { textAlign: "center" }}>Scheduled Completion Date</div>,
            //     Footer: "",
            //     accessor: (originalRow, index) => originalRow?.scheduledCompletionDate,
            //     Cell: ({ cell: { value } }) => (
            //         <div style={{ textAlign: "left" }}>
            //             {value || '-'}</div>
            //     ),
            // },
            // {
            //     id: "Targetted Bidding Completion Date",
            //     Header: () => <div style={
            //         { textAlign: "center" }}>Targetted Bidding Completion Date</div>,
            //     Footer: "",
            //     accessor: (originalRow, index) => originalRow?.targetBiddingCompletionDate,
            //     Cell: ({ cell: { value } }) => (
            //         <div style={{ textAlign: "left" }}>
            //             {value || '-'}</div>
            //     ),
            // },
            // {
            //     id: "Proposed Project Timeline",
            //     Header: () => <div style={
            //         { textAlign: "center" }}>Proposed Project Timeline</div>,
            //     Footer: "",
            //     accessor: (originalRow, index) => originalRow?.proposedProjectTimeline,
            //     Cell: ({ cell: { value } }) => (
            //         <div style={{ textAlign: "left" }}>
            //             {value || '-'}</div>
            //     ),
            // },

            {
                Header: 'Whether Action is Completed',
                accessor: 'status',
                Cell: ({ cell: { value } }) => (< div className="">
                    <b>
                        {value == 0 ? "Not Started" :
                            value == 1 ? "Work in progress" :
                                value == 9 ? "Completed" : value || '-'}
                    </b>
                </div>),
            },

            {
                id: "Action",
                Header: () => <div style={
                    { textAlign: "center" }}>Action</div>,

                accessor: (originalRow, index) => (
                    <div style={{ textAlign: "center" }
                    }>

                        <EDIT_ICON
                            size="20"
                            className="text-primary"
                            onClick={() => {
                                onClickEditData(originalRow);
                            }}
                        />
                    </div>
                ), button: true,

            },
            {
                id: "View",
                Header: () => <div style={{ textAlign: "center" }
                }>View</div>,

                accessor: (originalRow, index) => (
                    <div style={{ textAlign: "center" }
                    }>
                        <VIEW_ICON
                            size="20"

                            className="text-primary"
                            onClick={() => {
                                getUpdatedHistoryDetails(originalRow?.csTxnId, originalRow?.priorityItemDesc)
                                setUpdateHistoryModal(true);
                            }}

                        /> </div>

                ),
                button: true,
            }

        ],
        [hiddenColumns]
    )
    const updateHistoryColumns = [
        {
            id: "S.No",
            Header: () => <div
                style={{ textAlign: "center" }}>S.No</div>,

            Footer: "",
            accessor: (originalRow, index) => index + 1,
            Cell: ({ cell: { value } }) => (
                <div style={{ textAlign: "center" }}>
                    {value}</div>
            ),
        },
        {
            Header: 'Updated On',
            accessor: originalRow => dateFormatStringWithoutTimeStamp(originalRow?.deletedOn) || "-",
            Cell: ({ cell: { value } }) => (< div
                className="text-center">{value}</div>),
        },
        {
            id: "ItemId",
            Header: () => <div style={{ textAlign: "center" }}>Item </div>,

            Footer: "",
            accessor: (originalRow, index) => originalRow?.itemId,
            Cell: ({ cell: { value } }) => (
                <div style={{
                    textAlign: "center"

                }}>
                    {value}</div>
            ),
        },



    ];





    const getTenItemTypes = () => {
        masterService.getTenItemTypes().then((res) => {
            setTenItemTypes(res?.data);
        });
    };

    // const getNineProjectTypes = () => {
    //     masterService.getNineProjectTypes().then((res) => {
    //         setNineProjectTypes(res?.data);
    //     });
    // };

    const getItemTenTotalData = (deptId) => {
        masterService.getItemTenTotalData(deptId).then((res) => {
            setItemTenTotalData(res?.data);
            // setHiddenColumns(['Category'])
            setFilteredData(res?.data)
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
            }
            )

        }
    }

    const sortData = (dept) => {
        if (dept == 'all') {
            setFilteredData(itemTenTotalData)
        }
        else {
            setFilteredData(itemTenTotalData?.filter(x => x.deptId == dept))
        }
    }


    const onAddClick = (originalRow) => {

        setInitialValues(
            {
                ...initialValues,
                deptId: dept,
                isEdit: false,
                itemId: "",
                projectTypeId: "",
                subItemId: "",
                subItemIdAdd: "",
                projectName: "",
                pppType: "",
                projectLocation: "",
                sector: "",
                implementingAgency: "",
                projectCostInCrs: "",
                completionDate: "",
                agreementSigning: "",
                projectCompletionPercent: "",
                scheduledCompletionDate: "",
                targetBiddingCompletionDate: "",
                proposedProjectTimeline: "",
                status: '',
            }
        );
        setshowModal(true);
    };
    const onClickEditData = (originalRow) => {
        // getNineProjectTypes(originalRow?.itemId)
        setInitialValues({
            ...initialValues,
            csTxnId: originalRow?.csTxnId,
            itemId: originalRow?.itemId,
            subItemId: originalRow?.subItemId,
            subItemIdAdd: originalRow?.subItemIdAdd,
            projectTypeId: originalRow?.projectTypeId,
            deptId: originalRow?.deptId,
            projectName: originalRow?.projectName,
            pppType: originalRow?.pppType,
            projectLocation: originalRow?.projectLocation,
            sector: originalRow?.sector,
            implementingAgency: originalRow?.implementingAgency,
            projectCostInCrs: originalRow?.projectCostInCrs,
            completionDate: originalRow?.completionDate,
            agreementSigning: originalRow?.agreementSigning,
            projectCompletionPercent: originalRow?.projectCompletionPercent,
            scheduledCompletionDate: originalRow?.scheduledCompletionDate,
            targetBiddingCompletionDate: originalRow?.targetBiddingCompletionDate,
            proposedProjectTimeline: originalRow?.proposedProjectTimeline,
            status: originalRow?.status,
            isEdit: true,
        })

        setshowModal(true);

    };

    const onClickSaveData = (values) => {
        let formData = { ...values };
        values["deptId"] = dept;

        formData = Object.fromEntries(
            Object.entries(formData).filter(([key, value]) => value !== "" && value !== null && value !== undefined)
        );

        if (values?.isEdit) {

            masterService.updateTenItemService(values?.csTxnId, formData).then((res) => {
                if (res?.data?.status === "success") {
                    showNotification("success", res?.data?.message);
                    getItemTenTotalData(dept)
                    setshowModal(false);
                } else {
                    showNotification("warning", res?.data?.message);
                }
            });
        }

        else {
            masterService.saveTenItemService(formData).then((res) => {
                if (res?.data?.status === "success") {
                    showNotification("success", res?.data?.message);
                    getItemTenTotalData(dept)
                    setshowModal(false);
                } else {
                    showNotification("warning", res?.data?.message);
                }
            });
        }

    };



    useEffect(() => {
        // getNineProjectTypes()
        getItemTenTotalData(deptCode)
        getTenItemTypes()
        getDeptListMaster();
    }, []);


    return (
        <>
            <FormHeader formHeading=""></FormHeader>
            <Container fluid className='outer-page-content-container-big-large-withoutstyle'>
                <Row className='mb-4'>
                    <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12} className="page-titlespacing mb-0 ">
                        <div className="inner-herbpage-service-title-menu m-0">
                            <h1>Item Nine Master</h1>
                        </div>
                    </Col>
                </Row>
            </Container>
            <Container className="outer-page-content-container-big-large ">
                <StickyRowTopStrip />
                <Row className="m-2 mb-2">
                    <Row className="m-2 mb-2">


                        <Col xs={12} sm={12} md={4} lg={4} xl={4} xxl={4}>
                            <label class="fw-bold" htmlFor="filter2"> Department: </label>
                            <select
                                className="form-control"
                                name='filter2'
                                onChange={e => {
                                    sortData(e.target.value)
                                    setDept(e.target.value);
                                    getItemTenTotalData(e.target.value)

                                }}
                                disabled={departments.length == 1}
                            >
                                {departments.length == 1 ?
                                    <><option value='0'>{departments.filter(x => x?.deptId == deptCode)[0]?.descriptionLong}</option></>
                                    : <><option value='0'>ALL</option></>
                                }

                                {
                                    departments.map(x => <>
                                        <option value={x?.deptId}>{x?.descriptionLong}</option>
                                    </>)
                                }
                            </select>
                        </Col>
                        {
                            <Col xs={12} sm={12} md={4} lg={6} xl={6} xxl={6} className='d-flex justify-content-end'>
                                <button
                                    disabled={dept == 'all' || dept == 0}
                                    onClick={() => {
                                        // if (validationCheckDeptIdItemIds == true) {
                                        //     showNotification("error", "Data Already Existed")
                                        // }
                                        // else {
                                        onAddClick()
                                        // }

                                    }} className='btn btn-warning'>
                                    <BsFillPlusCircleFill className='me-2 fs-6' />Add
                                </button>
                            </Col>

                        }
                    </Row>

                </Row>
                {filteredData?.length > 0 ?

                    <Row className="mt-2">

                        <REGTable
                            columns={columns}
                            data={filteredData}
                            hiddenColumns={hiddenColumns}
                        />


                    </Row>
                    : <Row>
                        <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                            <h1 className='text-danger p-5' style={{ textAlign: "center" }}>No Data Found</h1>
                        </Col>
                    </Row>
                }
                <Modal
                    size="xl"
                    aria-labelledby="contained-modal-title-vcenter"
                    centered
                    show={showModal}
                >
                    <Modal.Header>
                        <Modal.Title>
                            {initialValues?.isEdit === true ? "Edit  " : "Add  "}
                        </Modal.Title>
                    </Modal.Header>
                    <Modal.Body>
                        <Container className='outer-page-content-container-big-large-withoutstyle'>
                            <Formik
                                initialValues={initialValues}
                                enableReinitialize={true}
                                validationSchema={Yup.object().shape({

                                    itemId: Yup.string().nullable().required("Required"),
                                    projectTypeId: Yup.string().nullable().required("Required"),
                                    deptId: Yup.string().nullable().required("Required"),
                                    projectName: Yup.string().nullable().required("Required"),
                                    pppType: Yup.string().nullable().required("Required"),
                                    projectLocation: Yup.string().nullable().required("Required"),
                                    sector: Yup.string().nullable().required("Required"),
                                    implementingAgency: Yup.string().nullable().required("Required"),
                                    projectCostInCrs: Yup.string().nullable().required("Required"),
                                    // completionDate: Yup.string().when("itemId", {
                                    //     is: (val) => val === "9A",
                                    //     then: Yup.string().required("Required")
                                    // }),
                                    // agreementSigning: Yup.string().when("itemId", {
                                    //     is: (val) => val === "9B",
                                    //     then: Yup.string().required("Required")
                                    // }),
                                    // projectCompletionPercent: Yup.string().when("itemId", {
                                    //     is: (val) => val === "9B",
                                    //     then: Yup.string().required("Required")
                                    // }),
                                    // scheduledCompletionDate: Yup.string().when("itemId", {
                                    //     is: (val) => val === "9B",
                                    //     then: Yup.string().required("Required")
                                    // }),
                                    // targetBiddingCompletionDate: Yup.string().when("itemId", {
                                    //     is: (val) => val === "9C",
                                    //     then: Yup.string().required("Required")
                                    // }),
                                    // proposedProjectTimeline: Yup.string().when("itemId", {
                                    //     is: (val) => val === "9C",
                                    //     then: Yup.string().required("Required")
                                    // }),
                                    status: Yup.string().nullable().required("Required"),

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
                                        <div>
                                            <Row className="m-3">
                                                <Col xs={12} sm={12} md={4} lg={4} xl={4} xxl={4}>
                                                    <label htmlFor="itemId">Item: <span className="text-danger">*</span></label>
                                                    <Field name="itemId">
                                                        {({ field, form }) => (
                                                            <Form.Select
                                                                {...field}
                                                                onChange={(e) => {
                                                                    setFieldValue("itemId", e.target.value)
                                                                    console.log("itemId-----------------", e.target.value)
                                                                    if (values?.isEdit === false) {
                                                                        masterService.getMaxNoOfSubItemIdForTen(dept, e.target.value).then((res) => {
                                                                            const newSubItemId = (res?.data || 0);
                                                                            setFieldValue("subItemId", newSubItemId);
                                                                        });
                                                                    }
                                                                }}
                                                                value={values.itemId}
                                                            >
                                                                <option value="">--Select--</option>
                                                                {tenItemTypes?.map((option, i) => (
                                                                    <option key={i} value={option?.itemId}> {option?.itemName}</option>
                                                                ))}
                                                            </Form.Select>
                                                        )}

                                                    </Field>
                                                    {touched.itemId && errors.itemId && <small className="text-danger form-text">{errors.itemId}</small>}

                                                </Col>


                                                {/* <Col xs={12} sm={12} md={4} lg={4} xl={4} xxl={4}>
                                                    <label htmlFor="projectTypeId">Project Type: <span className="text-danger">*</span></label>
                                                    <Field name="projectTypeId">
                                                        {({ field, form }) => (
                                                            <Form.Select
                                                                {...field}
                                                                onChange={(e) => {
                                                                    setFieldValue("projectTypeId", e.target.value)
                                                                    console.log("projectTypeId-----------------", e.target.value)
                                                                }}
                                                                value={values.projectTypeId}
                                                            >
                                                                <option value="">--Select--</option>
                                                                {nineProjectTypes?.map((option, i) => (
                                                                    <option key={i} value={option?.projectTypeId}> {option?.projectTypeName}</option>
                                                                ))}
                                                            </Form.Select>
                                                        )}

                                                    </Field>
                                                    {touched.projectTypeId && errors.projectTypeId && <small className="text-danger form-text">{errors.projectTypeId}</small>}

                                                </Col> */}

                                                <Col xs={12} sm={12} md={4} lg={4} xl={4} xxl={4}>
                                                    <label htmlFor="subItemId">Sub Item Id:<span className="text-danger">*</span></label>
                                                    <Field
                                                        type="text"
                                                        name="subItemId"
                                                        value={values?.subItemId}
                                                        className="form-control"
                                                        onChange={(e) => {
                                                            if (isValidNumberWithZero(e.target.value)) { // Assuming isValidNumberWithZero is defined
                                                                handleChange(e);
                                                            }
                                                        }}
                                                    />
                                                    {touched.subItemId && errors.subItemId && <small className="text-danger form-text">{errors.subItemId}</small>}
                                                </Col>
                                            </Row>
                                            <Row className='m-3'>
                                                <Col xs={12} sm={12} md={4} lg={4} xl={4} xxl={4}>
                                                    <label htmlFor="subItemIdAdd">Sub Item Id Add:</label>
                                                    <Field
                                                        type="text"
                                                        name="subItemIdAdd"
                                                        value={values?.subItemIdAdd}
                                                        className="form-control"
                                                        maxLength={10}
                                                        onChange={(e) => handleChange(e)}
                                                    />
                                                    {touched.subItemIdAdd && errors.subItemIdAdd && <small className="text-danger form-text">{errors.subItemIdAdd}</small>}
                                                </Col>
                                            </Row>

                                            {values?.itemId != "" &&


                                                <Row className='m-3'>

                                                    <Col xs={12} sm={12} md={4} lg={4} xl={4} xxl={4}>
                                                        <label className="fw-bold" htmlFor="filter2"> Department: </label>
                                                        <select
                                                            className="form-control"
                                                            name='filter2'
                                                            value={dept}
                                                            onChange={e => {
                                                                // sortData(e.target.value)
                                                                // setDept(e.target.value);
                                                                // if (departments.length == 1) {
                                                                //     getVisionMasterData()
                                                                // }
                                                                setFieldValue("deptId", dept)
                                                            }}
                                                            disabled
                                                        >
                                                            {departments.length == 1 ? <>
                                                                <option value='all'>{departments.filter(x => x?.deptId == deptCode)[0]?.descriptionLong}
                                                                </option>

                                                            </> : <><option value='all'>ALL</option></>}
                                                            {
                                                                departments.map(x => <>
                                                                    <option value={x?.deptId}>{x?.descriptionLong}</option>
                                                                </>)
                                                            }
                                                        </select>
                                                    </Col>


                                                    {(values?.itemId == "10A" && values?.itemId == "10B" )&&
                                                    
                                                    <Col xs={12} sm={12} md={4} lg={4} xl={4} xxl={4} className='mb-2'>
                                                    <label class="fw-bold" htmlFor="lineOfActivity">
                                                    Line  of Activity  :<span className="text-danger">*</span>
                                                    </label>
                                                    <Field
                                                        type="text"
                                                        name="lineOfActivity"
                                                        value={values?.lineOfActivity}
                                                        className="form-control"
                                                        // maxLength={10}
                                                        onChange={(e) => {
                                                            handleChange(e);
                                                        }}
                                                    />
                                                    {touched.lineOfActivity && errors.lineOfActivity && (
                                                        <small className="text-danger form-text">
                                                            {errors.lineOfActivity}
                                                        </small>
                                                    )}
                                                </Col>
                                               
                                             
                                                    }
                                                    {values?.itemId == '10D' &&
                                                        <>
                                                            <Col xs={12} sm={12} md={4} lg={4} xl={4} xxl={4} className='mb-2'>
                                                                <label class="fw-bold" htmlFor="investmentInCr">
                                                                    Proposed Investment (Rs. Cr):<span className="text-danger">*</span>
                                                                </label>
                                                                <Field
                                                                    type="text"
                                                                    name="investmentInCr"
                                                                    value={values?.investmentInCr}
                                                                    className="form-control"
                                                                    // maxLength={10}
                                                                    onChange={(e) => {
                                                                        handleChange(e);
                                                                    }}
                                                                />
                                                                {touched.investmentInCr && errors.investmentInCr && (
                                                                    <small className="text-danger form-text">
                                                                        {errors.investmentInCr}
                                                                    </small>
                                                                )}
                                                            </Col>
                                                            <Col xs={12} sm={12} md={4} lg={4} xl={4} xxl={4} className='mb-2'>
                                                                <label class="fw-bold" htmlFor="sourceOfLead">
                                                                    Source of Lead:<span className="text-danger">*</span>
                                                                </label>
                                                                <Field
                                                                    type="text"
                                                                    name="sourceOfLead"
                                                                    value={values?.sourceOfLead}
                                                                    className="form-control"
                                                                    // maxLength={10}
                                                                    onChange={(e) => {
                                                                        handleChange(e);
                                                                    }}
                                                                />
                                                                {touched.sourceOfLead && errors.sourceOfLead && (
                                                                    <small className="text-danger form-text">
                                                                        {errors.sourceOfLead}
                                                                    </small>
                                                                )}
                                                            </Col>

                                                            <Col xs={12} sm={12} md={4} lg={4} xl={4} xxl={4} className='mb-2'>
                                                                <label class="fw-bold" htmlFor="pointOfContact">
                                                                    Point of Contact:<span className="text-danger">*</span>
                                                                </label>
                                                                <Field
                                                                    type="text"
                                                                    name="pointOfContact"
                                                                    value={values?.pointOfContact}
                                                                    className="form-control"
                                                                    // maxLength={10}
                                                                    onChange={(e) => {
                                                                        handleChange(e);
                                                                    }}
                                                                />
                                                                {touched.pointOfContact && errors.pointOfContact && (
                                                                    <small className="text-danger form-text">
                                                                        {errors.pointOfContact}
                                                                    </small>
                                                                )}
                                                            </Col>
                                                            <Col xs={12} sm={12} md={4} lg={4} xl={4} xxl={4} className='mb-2'>
                                                                <label class="fw-bold" htmlFor="discussionsOngoing">
                                                                    Discussions ongoing:<span className="text-danger">*</span>
                                                                </label>
                                                                <Field
                                                                    type="text"
                                                                    name="discussionsOngoing"
                                                                    value={values?.discussionsOngoing}
                                                                    className="form-control"
                                                                    // maxLength={10}
                                                                    onChange={(e) => {
                                                                        handleChange(e);
                                                                    }}
                                                                />
                                                                {touched.discussionsOngoing && errors.discussionsOngoing && (
                                                                    <small className="text-danger form-text">
                                                                        {errors.discussionsOngoing}
                                                                    </small>
                                                                )}
                                                            </Col>
                                                            <Col xs={12} sm={12} md={4} lg={4} xl={4} xxl={4} className='mb-2'>
                                                                <label class="fw-bold" htmlFor="committed">
                                                                    Committed:<span className="text-danger">*</span>
                                                                </label>
                                                                <Field
                                                                    type="text"
                                                                    name="committed"
                                                                    value={values?.committed}
                                                                    className="form-control"
                                                                    // maxLength={10}
                                                                    onChange={(e) => {
                                                                        handleChange(e);
                                                                    }}
                                                                />
                                                                {touched.committed && errors.committed && (
                                                                    <small className="text-danger form-text">
                                                                        {errors.committed}
                                                                    </small>
                                                                )}
                                                            </Col>
                                                        </>
                                                    }


                                                    {(values?.itemId == '10B' && values?.itemId == '10C') &&

                                                        <Col xs={12} sm={12} md={4} lg={4} xl={4} xxl={4} className='mb-2'>
                                                            <label class="fw-bold" htmlFor="category">
                                                                Category:<span className="text-danger">*</span>
                                                            </label>
                                                            <Field
                                                                type="text"
                                                                name="category"
                                                                value={values?.category}
                                                                className="form-control"
                                                                // maxLength={10}
                                                                onChange={(e) => {
                                                                    handleChange(e);
                                                                }}
                                                            />
                                                            {touched.category && errors.category && (
                                                                <small className="text-danger form-text">
                                                                    {errors.category}
                                                                </small>
                                                            )}
                                                        </Col>

                                                    }

                                                    {(values?.itemId == '10A' && values?.itemId == '10B' && values?.itemId == '10C') &&
                                                        <>
                                                            <Col xs={12} sm={12} md={4} lg={4} xl={4} xxl={4} className='mb-2'>
                                                                <label class="fw-bold" htmlFor="districtCode">
                                                                District  :<span className="text-danger">*</span>
                                                                </label>
                                                                <Field
                                                                    type="text"
                                                                    name="districtCode"
                                                                    value={values?.districtCode}
                                                                    className="form-control"
                                                                    // maxLength={10}
                                                                    onChange={(e) => {
                                                                        handleChange(e);
                                                                    }}
                                                                />
                                                                {touched.districtCode && errors.districtCode && (
                                                                    <small className="text-danger form-text">
                                                                        {errors.districtCode}
                                                                    </small>
                                                                )}
                                                            </Col>
                                                            <Col xs={12} sm={12} md={4} lg={4} xl={4} xxl={4} className='mb-2'>
                                                                <label class="fw-bold" htmlFor="investmentInCr">
                                                                Investment (Rs. Cr):<span className="text-danger">*</span>
                                                                </label>
                                                                <Field
                                                                    type="text"
                                                                    name="investmentInCr"
                                                                    value={values?.investmentInCr}
                                                                    className="form-control"
                                                                    // maxLength={10}
                                                                    onChange={(e) => {
                                                                        handleChange(e);
                                                                    }}
                                                                />
                                                                {touched.investmentInCr && errors.investmentInCr && (
                                                                    <small className="text-danger form-text">
                                                                        {errors.investmentInCr}
                                                                    </small>
                                                                )}
                                                            </Col>
                                                            <Col xs={12} sm={12} md={4} lg={4} xl={4} xxl={4} className='mb-2'>
                                                                <label class="fw-bold" htmlFor="employment">
                                                                    Employment:<span className="text-danger">*</span>
                                                                </label>
                                                                <Field
                                                                    type="text"
                                                                    name="employment"
                                                                    value={values?.employment}
                                                                    className="form-control"
                                                                    // maxLength={10}
                                                                    onChange={(e) => {
                                                                        handleChange(e);
                                                                    }}
                                                                />
                                                                {touched.employment && errors.employment && (
                                                                    <small className="text-danger form-text">
                                                                        {errors.employment}
                                                                    </small>
                                                                )}
                                                            </Col>
                                                            <Col xs={12} sm={12} md={4} lg={4} xl={4} xxl={4} className='mb-2'>
                                                                <label class="fw-bold" htmlFor="statusRemarks">
                                                                    Status Remarks:<span className="text-danger">*</span>
                                                                </label>
                                                                <Field
                                                                    type="text"
                                                                    name="statusRemarks"
                                                                    value={values?.statusRemarks}
                                                                    className="form-control"
                                                                    // maxLength={10}
                                                                    onChange={(e) => {
                                                                        handleChange(e);
                                                                    }}
                                                                />
                                                                {touched.statusRemarks && errors.statusRemarks && (
                                                                    <small className="text-danger form-text">
                                                                        {errors.statusRemarks}
                                                                    </small>
                                                                )}
                                                            </Col>
                                                        </>

                                                    }





                                                    <Col xs={12} sm={12} md={4} lg={4} xl={4} xxl={4} className='mb-2'>
                                                        <label class="fw-bold" htmlFor='status'>whether Action is Completed :<span className="text-danger">*</span></label>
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

                                                    <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                                                        <label><b>Remarks {remaininCharacters(MORE_DETAILS_OF_WORK_LENGTH, values?.remarks)} :</b><span className="text-danger">*</span></label>
                                                        <Field as="textarea" name="remarks" value={values?.remarks} className="form-control" maxLength={MORE_DETAILS_OF_WORK_LENGTH} />
                                                        {touched.remarks && errors.remarks && <small className="text-danger form-text">{errors.remarks}</small>}
                                                    </Col>
                                                </Row>
                                            }

                                            <Col xs={12} sm={12} md={3} lg={3}
                                                xl={3} xxl={3} className="m-3">
                                                <Button type="submit">
                                                    {values?.isEdit ? "Update " : "Save "} </Button>

                                                &nbsp; &nbsp;
                                                &nbsp;
                                                <Button
                                                    type="button"

                                                    variant="warning"
                                                    onClick={() => {
                                                        setshowModal(false);
                                                    }
                                                    }
                                                >
                                                    Cancel
                                                </Button>
                                            </Col>
                                        </div>


                                    </form>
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
                        <Col xs={12} sm={12}
                            md={11} lg={11} xl={11} xxl={11}>
                            <Modal.Title>
                                Change History
                            </Modal.Title>
                        </Col>
                        <Col xs={12} sm={12} md={1} lg={1}
                            xl={1} xxl={1}
                            className='text-end'>
                            <Button
                                type="button"
                                variant="secondary"

                                onClick={() => {
                                    setUpdateHistoryModal(false);
                                }}  >

                                <MdClose />
                            </Button> </Col>

                    </Modal.Header>
                    <Modal.Body>
                        <Container
                            className='outer-page-content-container-big-large-withoutstyle'>
                            {
                                updateHistoryData?.length > 0 ?
                                    <Col xs={12} sm={12}
                                        md={12} lg={12} xl={12} xxl={12}
                                    >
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
                                        xl={12} xxl={12}
                                    >
                                        <h5 style={{ textAlign: 'center' }
                                        }>There is No History Available For Vision Documents</h5>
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

            </Container>

        </>
    )
}

export default ItemTenMstServiceScreen


