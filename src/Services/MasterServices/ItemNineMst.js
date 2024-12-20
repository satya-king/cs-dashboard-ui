import { Field, Formik } from 'formik'
import React, { useEffect, useState } from 'react'
import { Button, Col, Container, Form, Modal, OverlayTrigger, Row, Tooltip } from 'react-bootstrap'
import { BsFillPlusCircleFill } from 'react-icons/bs'
import { MdClose } from 'react-icons/md'
import * as Yup from 'yup'
import FormHeader from '../../Components/Header/FormHeader'
import StickyRowTopStrip from '../../Components/utils/StickyRowTopStrip'
import { changeDateFormatForUpdatedOn, dateFormatStringWithoutTimeStamp, DETAILS_OF_WORK_LENGTH, EDIT_ICON, isValidNumberWithZero, isValidRate, isValidRate4Decimals, PDF_ICON, remaininCharacters, showNotification, VIEW_ICON } from '../CommonServices/commonFunctions'
import masterService from '../CommonServices/masterService'
import REGTable from '../Tables/RegularTable'

function ItemNineMst({ isHistoryModal, historyDeptCode, fromDate, toDate }) {
    const [showModal, setshowModal] = useState(false);
    const [updateHistoryModal, setUpdateHistoryModal] = useState(false);
    const [departments, setDepartments] = useState([]);
    const [filteredData, setFilteredData] = useState([]);
    const [dept, setDept] = useState(0);
    const [nineItemTableTypes, setNineItemTableTypes] = useState([]);
    const [nineProjectTypes, setNineProjectTypes] = useState([]);
    const [itemNineTotalData, setItemNineTotalData] = useState([]);
    const [hiddenColumns, setHiddenColumns] = useState([])
    const [itemIdData, setItemIdData] = useState('0');
    const [subItemIdData, setSubItemIdData] = useState('');
    const [title, setTitle] = useState("All PPP projects & initiation of new PPP projects as per the directions of HCM");
    const deptCode = localStorage.getItem("deptCode")
    const isDeptUser = deptCode == 0


    const [initialValues, setInitialValues] = useState({
        csTxnId: "",
        isEdit: false,
        itemId: "",
        projectTypeId: "",
        itemIdData: "",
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


    const getItemNinePdf = () => {
        masterService.viewItemNinePdf().then(res => {
            if (res.data) {
                const url = window.URL.createObjectURL(new Blob([res.data], { type: "application/pdf" }));
                let tab = window.open();
                tab.location.href = url;
            }
        });
    };

    const getProjectTypeIdName = (projectTypeId) => {
        return nineProjectTypes?.filter(x => x?.projectTypeId == projectTypeId)[0]?.projectTypeName || 0

    }
    const [updateHistoryData, setUpdateHistoryData] = useState([]);
    const [modalHeading, setModalHeading] = useState('');
    const getUpdatedHistoryDetails = (csTxnId, heading) => {
        masterService.getUpdatedHistoryDetails(csTxnId, 9).then(res => {
            setUpdateHistoryData(res?.data)
            setModalHeading(heading)
        })
    }
    const columns = React.useMemo(
        () => [
            {
                id: "S.No",
                width: "3%",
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
                width: "5%",
                Header: () => <div style={{ textAlign: "left" }}>Item Name</div>,

                Footer: "",
                accessor: (originalRow, index) => originalRow?.itemId,
                Cell: ({ cell: { value } }) => (
                    <div style={{
                        textAlign: "left"

                    }}>
                        {getItemNameById(value)}</div>
                ),
            },
            // {
            //     id: "Project Type",
            //     width: "5%",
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
                width: "9%",
                accessor: 'deptId',
                Cell: ({ cell: { value } }) => (< div
                    className="">
                    <b>
                        {departments?.filter(x => x.deptId == value)[0]?.descriptionLong ||
                            "-"}
                    </b>
                </div>),
            },

            {
                id: "Project Name",
                width: "10%",
                Header: () => <div style={
                    { textAlign: "center" }}>Project Name</div>,
                Footer: "",
                accessor: (originalRow, index) => originalRow?.projectName,
                Cell: ({ cell: { value } }) => (
                    <div style={{ textAlign: "left" }}>
                        {value || '-'}</div>
                ),
            },

            {
                id: "PPP Type",
                width: "5%",
                Header: () => <div style={
                    { textAlign: "center" }}>PPP Type</div>,
                Footer: "",
                accessor: (originalRow, index) => originalRow?.pppType,
                Cell: ({ cell: { value } }) => (
                    <div style={{ textAlign: "left" }}>
                        {value || '-'}</div>
                ),
            },
            {
                id: "Project Location",
                width: "5%",
                Header: () => <div style={
                    { textAlign: "center" }}>Project Location</div>,
                Footer: "",
                accessor: (originalRow, index) => originalRow?.projectLocation,
                Cell: ({ cell: { value } }) => (
                    <div style={{ textAlign: "left" }}>
                        {value || '-'}</div>
                ),
            },
            {
                id: "Sector",
                width: "5%",
                Header: () => <div style={
                    { textAlign: "center" }}>Sector</div>,
                Footer: "",
                accessor: (originalRow, index) => originalRow?.sector,
                Cell: ({ cell: { value } }) => (
                    <div style={{ textAlign: "left" }}>
                        {value || '-'}</div>
                ),
            },
            {
                id: "Implementing Agency",
                width: "7%",
                Header: () => <div style={
                    { textAlign: "center" }}>Implementing Agency</div>,
                Footer: "",
                accessor: (originalRow, index) => originalRow?.implementingAgency,
                Cell: ({ cell: { value } }) => (
                    <div style={{ textAlign: "left" }}>
                        {value || '-'}</div>
                ),
            },
            {
                id: "Project Cost (In Crs.)",
                width: "5%",
                Header: () => <div style={
                    { textAlign: "center" }}>Project Cost (In Crs.)</div>,
                Footer: "",
                accessor: (originalRow, index) => originalRow?.projectCostInCrs,
                Cell: ({ cell: { value } }) => (
                    <div style={{ textAlign: "left" }}>
                        {value || '-'}</div>
                ),
            },
            {
                id: "Completion Date",
                width: "5%",
                Header: () => <div style={
                    { textAlign: "center" }}>Completion Date</div>,
                Footer: "",
                accessor: (originalRow, index) => originalRow?.completionDate,
                Cell: ({ cell: { value } }) => (
                    <div style={{ textAlign: "left" }}>
                        {value || '-'}</div>
                ),
            },
            {
                id: "Agreement Signing",
                width: "5%",
                Header: () => <div style={
                    { textAlign: "center" }}>Agreement Signing</div>,
                Footer: "",
                accessor: (originalRow, index) => originalRow?.agreementSigning,
                Cell: ({ cell: { value } }) => (
                    <div style={{ textAlign: "left" }}>
                        {value || '-'}</div>
                ),
            },
            {
                id: "Project Completion (%)",
                width: "5%",
                Header: () => <div style={
                    { textAlign: "center" }}>Project Completion (%)</div>,
                Footer: "",
                accessor: (originalRow, index) => originalRow?.projectCompletionPercent,
                Cell: ({ cell: { value } }) => (
                    <div style={{ textAlign: "left" }}>
                        {value || '-'}</div>
                ),
            },
            {
                id: "Scheduled Completion Date",
                width: "5%",
                Header: () => <div style={
                    { textAlign: "center" }}>Scheduled Completion Date</div>,
                Footer: "",
                accessor: (originalRow, index) => originalRow?.scheduledCompletionDate,
                Cell: ({ cell: { value } }) => (
                    <div style={{ textAlign: "left" }}>
                        {value || '-'}</div>
                ),
            },
            {
                id: "Targetted Bidding Completion Date",
                width: "5%",
                Header: () => <div style={
                    { textAlign: "center" }}>Targetted Bidding Completion Date</div>,
                Footer: "",
                accessor: (originalRow, index) => originalRow?.targetBiddingCompletionDate,
                Cell: ({ cell: { value } }) => (
                    <div style={{ textAlign: "left" }}>
                        {value || '-'}</div>
                ),
            },
            {
                id: "Proposed Project Timeline",
                width: "5%",
                Header: () => <div style={
                    { textAlign: "center" }}>Proposed Project Timeline</div>,
                Footer: "",
                accessor: (originalRow, index) => originalRow?.proposedProjectTimeline,
                Cell: ({ cell: { value } }) => (
                    <div style={{ textAlign: "left" }}>
                        {value || '-'}</div>
                ),
            },

            {
                id: "Whether Action is Completed",
                Header: () => <div style={{ textAlign: "center" }}>Status</div>,
                width: "5%",
                accessor: 'status',
                Cell: ({ cell: { value } }) => (
                    <div>
                        {value == 0 ? "Not Started" :
                            value == 1 ? "Work in progress" :
                                value == 9 ? "Completed" : value || '-'}
                    </div>),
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
                width: "6%",
                Header: () => <div style={{ textAlign: "center" }}>Action</div>,

                accessor: (originalRow, index) => (
                    <div style={{ textAlign: "center" }}>
                        <Button size='sm' variant='primary' className='me-2'>
                            <VIEW_ICON
                                onClick={() => {
                                    getUpdatedHistoryDetails(originalRow?.csTxnId, originalRow?.priorityItemDesc)
                                    setUpdateHistoryModal(true);
                                }}
                            />
                        </Button>
                        {
                            isHistoryModal ? <>

                            </> : <>
                                <Button size='sm' variant='warning'>
                                    <EDIT_ICON
                                        onClick={() => {
                                            onClickEditData(originalRow);
                                            setItemIdData(originalRow?.itemId)
                                        }}
                                    />
                                </Button>
                            </>
                        }
                    </div>
                ),
                button: true,
            },

            // {
            //     id: "Edit",
            //     width: "3%",
            //     Header: () => <div style={{ textAlign: "center" }}>Edit</div>,
            //     accessor: (originalRow, index) => (
            //         <div style={{ textAlign: "center" }}>
            //             <EDIT_ICON
            //                 size="20"
            //                 className="text-primary"
            //                 onClick={() => {
            //                     onClickEditData(originalRow);
            //                     setItemIdData(originalRow?.itemId)
            //                 }}
            //             />
            //         </div>
            //     ),
            //     button: true,
            // },
        ],
        [hiddenColumns]
    )
    const updateHistoryColumns = [
        {
            id: "S.No",
            Header: () => <div
                style={{ textAlign: "center" }}>S.No</div>,

            accessor: (originalRow, index) => index + 1,
            Cell: ({ cell: { value } }) => (
                <div style={{ textAlign: "center" }}>
                    {value}</div>
            ),
            Footer: "",
        },
        {
            Header: 'Updated On',
            accessor: originalRow => dateFormatStringWithoutTimeStamp(originalRow?.deletedOn) || "-",
            Cell: ({ cell: { value } }) => (< div
                className="text-center">{value}</div>),
        },
        {
            id: "Project Name",
            Header: () => <div style={{ textAlign: "left" }}>Project Name</div>,

            Footer: "",
            accessor: (originalRow, index) => originalRow?.projectName,
            Cell: ({ cell: { value } }) => (
                <div style={{
                    textAlign: "left"

                }}>
                    {value || '-'}</div>
            ),
        },
        {
            Header: "Whether Action is Completed", accessor: 'status',
            Cell: ({ cell: { value } }) => (< div className="">
                <b>
                    {value == 0 ? "Not Started" :
                        value == 1 ? "Work in progress" :
                            value == 9 ? "Completed" : value || '-'}
                </b>
            </div>),
        },


    ];





    const getNineItemTableTypes = () => {
        masterService.getNineItemTableTypes().then((res) => {
            setNineItemTableTypes(res?.data);
        });
    };

    const getNineProjectTypes = () => {
        masterService.getNineProjectTypes().then((res) => {
            setNineProjectTypes(res?.data);
        });
    };

    const getItemNineTotalData = () => {

        if (isHistoryModal) {
            masterService.getItemChangeHistory('9', historyDeptCode, fromDate, toDate).then(res => {
                setItemNineTotalData(res?.data);
                setFilteredData(res?.data)
                if (itemIdData == "9A") {
                    setHiddenColumns(['Agreement Signing', 'Project Completion (%)', 'Scheduled Completion Date', 'Targetted Bidding Completion Date', 'Proposed Project Timeline'])
                }
                else if (itemIdData == "9B") {
                    setHiddenColumns(['Completion Date', 'Targetted Bidding Completion Date', 'Proposed Project Timeline'])
                }
                else if (itemIdData == "9C") {
                    setHiddenColumns(['Completion Date', 'Agreement Signing', 'Project Completion (%)', 'Scheduled Completion Date'])
                }
                else {
                    setHiddenColumns(['Completion Date', 'Agreement Signing', 'Project Completion (%)', 'Scheduled Completion Date', 'Targetted Bidding Completion Date', 'Proposed Project Timeline'])
                }
            })
        } else {
            masterService.getItemNineTotalData(dept, itemIdData).then((res) => {
                setItemNineTotalData(res?.data);
                setFilteredData(res?.data)
                if (itemIdData == "9A") {
                    setHiddenColumns(['Agreement Signing', 'Project Completion (%)', 'Scheduled Completion Date', 'Targetted Bidding Completion Date', 'Proposed Project Timeline'])
                }
                else if (itemIdData == "9B") {
                    setHiddenColumns(['Completion Date', 'Targetted Bidding Completion Date', 'Proposed Project Timeline'])
                }
                else if (itemIdData == "9C") {
                    setHiddenColumns(['Completion Date', 'Agreement Signing', 'Project Completion (%)', 'Scheduled Completion Date'])
                }
                else {
                    setHiddenColumns(['Completion Date', 'Agreement Signing', 'Project Completion (%)', 'Scheduled Completion Date', 'Targetted Bidding Completion Date', 'Proposed Project Timeline'])
                }

            });

            masterService.getMaxNoOfSubItemIdForNine(dept, itemIdData).then((res) => {
                const newSubItemId = (res?.data || 0);
                setSubItemIdData(newSubItemId);
            });
        }

    };




    const getItemNameBySchemeName = (code) => {
        masterService.getItemNameBySchemeName(code).then(res => {
            setTitle(res.data)
        })
    }
    const getItemNameById = (id) => {
        return nineItemTableTypes?.filter(x => x?.itemId == id)[0]?.itemName || 0
    }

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
        getNineProjectTypes()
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
        values["itemId"] = itemIdData
        values["subItemId"] = subItemIdData


        formData = Object.fromEntries(
            Object.entries(formData).filter(([key, value]) => value !== "" && value !== null && value !== undefined)
        );

        if (values?.isEdit) {

            masterService.updateNineItemService(values?.csTxnId, formData).then((res) => {
                if (res?.data?.status === "success") {
                    showNotification("success", res?.data?.message);
                    getItemNineTotalData()
                    setshowModal(false);
                } else {
                    showNotification("warning", res?.data?.message);
                }
            });
        }

        else {
            masterService.saveNineItemService(formData).then((res) => {
                if (res?.data?.status === "success") {
                    showNotification("success", res?.data?.message);
                    getItemNineTotalData()
                    setshowModal(false);
                } else {
                    showNotification("warning", res?.data?.message);
                }
            });
        }

    };



    useEffect(() => {
        getItemNameBySchemeName(9)
        getNineProjectTypes()
        getItemNineTotalData()
        getNineItemTableTypes()
        getDeptListMaster();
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
                                    <h1>{title}</h1>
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
                        <label class="fw-bold" htmlFor="filter2"> Department: </label>
                        <select
                            className="form-control"
                            name='filter2'
                            onChange={e => {
                                // sortData(e.target.value)
                                // if (e.target.value != "" && itemIdData != "") {
                                //     getItemNineTotalData(dept, e.target.value)
                                // }
                                setDept(e.target.value);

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

                    <Col xs={12} sm={12} md={3} lg={3} xl={3} xxl={3}>
                        <label class="fw-bold" htmlFor="filter"> Status: </label>
                        <select
                            className="form-control"
                            name='filter'
                            onChange={e => {
                                // if (e.target.value != "" && dept != "") {
                                //     getItemNineTotalData(e.target.value, dept)
                                // }
                                setItemIdData(e.target.value);

                            }}
                        >
                            <option value='0'>ALL</option>
                            {nineItemTableTypes?.map((option, i) => (
                                <option key={i} value={option?.itemId}> {option?.itemName}</option>
                            ))}
                        </select>
                    </Col>

                    <Col xs={12} sm={12} md={3} lg={3} xl={3} xxl={3} style={{ textAlign: 'left', marginTop: '1.5em' }} >
                        <Button variant="success" onClick={() => { getItemNineTotalData() }}>Get</Button>
                    </Col>

                    <Col xs={12} sm={12} md={3} lg={3} xl={3} xxl={3} className='mt-4 d-flex justify-content-end'>

                        {/* <Button className='me-2'
                            variant="warning"
                            onClick={() => { getItemNinePdf() }}><PDF_ICON />
                            &nbsp; Detailed
                        </Button> */}
                        {
                            isHistoryModal ? <>

                            </> : <>
                                <Button
                                    variant='warning'
                                    disabled={((dept == 'all' || dept == 0 || itemIdData == 0) && (departments.length > 1))}
                                    onClick={() => {
                                        // if (validationCheckDeptIdItemIds == true) {
                                        //     showNotification("error", "Data Already Existed")
                                        // }
                                        // else {
                                        onAddClick()
                                        // }

                                    }}>
                                    <BsFillPlusCircleFill className='me-2 fs-6' />Add
                                </Button>
                            </>
                        }
                    </Col>
                </Row>

                {/* 
                <Row>
                    {
                        <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12} className='d-flex justify-content-end'>
                            <button
                                disabled={dept == 'all' || dept == 0 || itemIdData == 0}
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
                </Row> */}

                {filteredData?.length > 0 ?
                    <REGTable
                        columns={columns}
                        data={filteredData}
                        hiddenColumns={hiddenColumns}
                    />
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
                                    // deptId: Yup.string().nullable().required("Required"),
                                    // subItemId: Yup.string().nullable().required("Required"),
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
                                    // status: Yup.string().nullable().required("Required"),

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
                                                    <label htmlFor="itemId">Status: <span className="text-danger">*</span></label>
                                                    <Field name="itemId">
                                                        {({ field, form }) => (
                                                            <Form.Select
                                                                {...field}
                                                                onChange={(e) => {
                                                                    setFieldValue("itemId", e.target.value)
                                                                    setItemIdData(e.target.value)
                                                                    getNineProjectTypes()
                                                                    console.log("itemId-----------------", e.target.value)
                                                                    if (values?.isEdit === false) {
                                                                        masterService.getMaxNoOfSubItemIdForNine(dept, e.target.value).then((res) => {
                                                                            const newSubItemId = (res?.data || 0);
                                                                            setFieldValue("subItemId", newSubItemId);
                                                                        });
                                                                    }
                                                                }}
                                                                value={values?.isEdit ? values.itemId : itemIdData}
                                                            // disabled
                                                            >
                                                                <option value="">--Select--</option>
                                                                {nineItemTableTypes?.map((option, i) => (
                                                                    <option key={i} value={option?.itemId}> {option?.itemName}</option>
                                                                ))}
                                                            </Form.Select>
                                                        )}

                                                    </Field>

                                                    {touched.itemId && errors.itemId && <small className="text-danger form-text">{errors.itemId}</small>}

                                                </Col>


                                                <Col xs={12} sm={12} md={4} lg={4} xl={4} xxl={4}>
                                                    <label htmlFor="projectTypeId">Project Type: <span className="text-danger">*</span></label>
                                                    <Field name="projectTypeId">
                                                        {({ field, form }) => (
                                                            <Form.Select
                                                                {...field}
                                                                onChange={(e) => {
                                                                    setFieldValue("projectTypeId", e.target.value)
                                                                    console.log("projectTypeId-----------------", e.target.value)
                                                                    setFieldValue("itemId", itemIdData)
                                                                    setFieldValue("subItemId", subItemIdData)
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

                                                </Col>

                                                <Col xs={12} sm={12} md={4} lg={4} xl={4} xxl={4}>
                                                    <label htmlFor="subItemId">Sub Item Id:<span className="text-danger">*</span></label>
                                                    <Field
                                                        type="text"
                                                        name="subItemId"
                                                        value={values?.isEdit ? values?.subItemId : subItemIdData}
                                                        className="form-control"
                                                        onChange={(e) => {
                                                            if (isValidNumberWithZero(e.target.value)) {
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

                                            {itemIdData != "" &&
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
                                                                <option value='0'>{departments.filter(x => x?.deptId == deptCode)[0]?.descriptionLong}
                                                                </option>

                                                            </> : <><option value='0'>ALL</option></>}
                                                            {
                                                                departments.map(x => <>
                                                                    <option value={x?.deptId}>{x?.descriptionLong}</option>
                                                                </>)
                                                            }
                                                        </select>
                                                    </Col>


                                                    <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                                                        <label>Project Name {remaininCharacters(DETAILS_OF_WORK_LENGTH, values?.projectName)} :<span className="text-danger">*</span></label>
                                                        <Field as="textarea" name="projectName" value={values?.projectName} className="form-control" maxLength={DETAILS_OF_WORK_LENGTH} />
                                                        {touched.projectName && errors.projectName && <small className="text-danger form-text">{errors.projectName}</small>}
                                                    </Col>

                                                    <Col xs={12} sm={12} md={4} lg={4} xl={4} xxl={4} className='mb-2'>
                                                        <label class="fw-bold" htmlFor="pppType"> PPP Type:<span className="text-danger">*</span> </label>
                                                        <Field
                                                            type="text"
                                                            name="pppType"
                                                            value={values?.pppType}
                                                            className="form-control"
                                                            // maxLength={50}
                                                            onChange={(e) => {
                                                                handleChange(e);
                                                            }}
                                                        />
                                                        {touched.pppType && errors.pppType && (
                                                            <small className="text-danger form-text">
                                                                {errors.pppType}
                                                            </small>
                                                        )}
                                                    </Col>

                                                    <Col xs={12} sm={12} md={4} lg={4} xl={4} xxl={4} className='mb-2'>
                                                        <label class="fw-bold" htmlFor="projectLocation">  Project Location:<span className="text-danger">*</span></label>
                                                        <Field
                                                            type="text"
                                                            name="projectLocation"
                                                            value={values?.projectLocation}
                                                            className="form-control"
                                                            // maxLength={10}
                                                            onChange={(e) => {
                                                                handleChange(e);
                                                            }}
                                                        />
                                                        {touched.projectLocation && errors.projectLocation && (<small className="text-danger form-text"> {errors.projectLocation} </small>)}
                                                    </Col>
                                                    <Col xs={12} sm={12} md={4} lg={4} xl={4} xxl={4} className='mb-2'>
                                                        <label class="fw-bold" htmlFor="sector"> Sector:<span className="text-danger">*</span></label>
                                                        <Field
                                                            type="text"
                                                            name="sector"
                                                            value={values?.sector}
                                                            className="form-control"
                                                            // maxLength={10}
                                                            onChange={(e) => {
                                                                handleChange(e);
                                                            }}
                                                        />
                                                        {touched.sector && errors.sector && (<small className="text-danger form-text"> {errors.sector}</small>)}
                                                    </Col>

                                                    <Col xs={12} sm={12} md={4} lg={4} xl={4} xxl={4} className='mb-2'>
                                                        <label class="fw-bold" htmlFor="implementingAgency">
                                                            Implementing Agency :<span className="text-danger">*</span>
                                                        </label>
                                                        <Field
                                                            type="text"
                                                            name="implementingAgency"
                                                            value={values?.implementingAgency}
                                                            className="form-control"
                                                            // maxLength={10}
                                                            onChange={(e) => {
                                                                handleChange(e);
                                                            }}
                                                        />
                                                        {touched.implementingAgency && errors.implementingAgency && (
                                                            <small className="text-danger form-text">
                                                                {errors.implementingAgency}
                                                            </small>
                                                        )}
                                                    </Col>

                                                    <Col xs={12} sm={12} md={4} lg={4} xl={4} xxl={4} className='mb-2'>
                                                        <label class="fw-bold" htmlFor="projectCostInCrs">
                                                            Project Cost (In Crs.) :<span className="text-danger">*</span>
                                                        </label>
                                                        <Field
                                                            type="text"
                                                            name="projectCostInCrs"
                                                            value={values?.projectCostInCrs}
                                                            className="form-control"
                                                            // maxLength={10}
                                                            onChange={(e) => {
                                                                if (isValidRate4Decimals(e.target.value)) {
                                                                    handleChange(e);
                                                                }
                                                            }}
                                                        />
                                                        {touched.projectCostInCrs && errors.projectCostInCrs && (
                                                            <small className="text-danger form-text">
                                                                {errors.projectCostInCrs}
                                                            </small>
                                                        )}
                                                    </Col>
                                                    <Col xs={12} sm={12} md={4} lg={4} xl={4} xxl={4} className='mb-2'>
                                                        <label class="fw-bold" htmlFor="completionDate">
                                                            Completion Date :<span className="text-danger">*</span>
                                                        </label>
                                                        <Field
                                                            type="text"
                                                            name="completionDate"
                                                            value={values?.completionDate}
                                                            className="form-control"
                                                            // maxLength={10}
                                                            onChange={(e) => {
                                                                handleChange(e);
                                                            }}
                                                        />
                                                        {touched.completionDate && errors.completionDate && (
                                                            <small className="text-danger form-text">
                                                                {errors.completionDate}
                                                            </small>
                                                        )}
                                                    </Col>
                                                    {(itemIdData == '9B') &&
                                                        <>
                                                            <Col xs={12} sm={12} md={4} lg={4} xl={4} xxl={4} className='mb-2'>
                                                                <label class="fw-bold" htmlFor="agreementSigning">
                                                                    Agreement Signing:<span className="text-danger">*</span>
                                                                </label>
                                                                <Field
                                                                    type="text"
                                                                    name="agreementSigning"
                                                                    value={values?.agreementSigning}
                                                                    className="form-control"
                                                                    // maxLength={10}
                                                                    onChange={(e) => {
                                                                        handleChange(e);
                                                                    }}
                                                                />
                                                                {touched.agreementSigning && errors.agreementSigning && (
                                                                    <small className="text-danger form-text">
                                                                        {errors.agreementSigning}
                                                                    </small>
                                                                )}
                                                            </Col>
                                                            <Col xs={12} sm={12} md={4} lg={4} xl={4} xxl={4} className='mb-2'>
                                                                <label class="fw-bold" htmlFor="projectCompletionPercent">
                                                                    Project Completion (%) :<span className="text-danger">*</span>
                                                                </label>
                                                                <Field
                                                                    type="text"
                                                                    name="projectCompletionPercent"
                                                                    value={values?.projectCompletionPercent}
                                                                    className="form-control"
                                                                    // maxLength={10}
                                                                    onChange={(e) => {
                                                                        handleChange(e);
                                                                    }}
                                                                />
                                                                {touched.projectCompletionPercent && errors.projectCompletionPercent && (
                                                                    <small className="text-danger form-text">
                                                                        {errors.projectCompletionPercent}
                                                                    </small>
                                                                )}
                                                            </Col>
                                                            <Col xs={12} sm={12} md={4} lg={4} xl={4} xxl={4} className='mb-2'>
                                                                <label class="fw-bold" htmlFor="scheduledCompletionDate">
                                                                    Scheduled Completion Date :<span className="text-danger">*</span>
                                                                </label>
                                                                <Field
                                                                    type="text"
                                                                    name="scheduledCompletionDate"
                                                                    value={values?.scheduledCompletionDate}
                                                                    className="form-control"
                                                                    // maxLength={10}
                                                                    onChange={(e) => {
                                                                        handleChange(e);
                                                                    }}
                                                                />
                                                                {touched.scheduledCompletionDate && errors.scheduledCompletionDate && (
                                                                    <small className="text-danger form-text">
                                                                        {errors.scheduledCompletionDate}
                                                                    </small>
                                                                )}
                                                            </Col>
                                                        </>
                                                    }
                                                    {(itemIdData == '9C') &&
                                                        <>
                                                            <Col xs={12} sm={12} md={4} lg={4} xl={4} xxl={4} className='mb-2'>
                                                                <label class="fw-bold" htmlFor="targetBiddingCompletionDate">
                                                                    Targetted Bidding Completion Date :<span className="text-danger">*</span>
                                                                </label>
                                                                <Field
                                                                    type="text"
                                                                    name="targetBiddingCompletionDate"
                                                                    value={values?.targetBiddingCompletionDate}
                                                                    className="form-control"
                                                                    // maxLength={10}
                                                                    onChange={(e) => {
                                                                        handleChange(e);
                                                                    }}
                                                                />
                                                                {touched.targetBiddingCompletionDate && errors.targetBiddingCompletionDate && (
                                                                    <small className="text-danger form-text">
                                                                        {errors.targetBiddingCompletionDate}
                                                                    </small>
                                                                )}
                                                            </Col>
                                                            <Col xs={12} sm={12} md={4} lg={4} xl={4} xxl={4} className='mb-2'>
                                                                <label class="fw-bold" htmlFor="proposedProjectTimeline">
                                                                    Proposed Project Timeline :<span className="text-danger">*</span>
                                                                </label>
                                                                <Field
                                                                    type="text"
                                                                    name="proposedProjectTimeline"
                                                                    value={values?.proposedProjectTimeline}
                                                                    className="form-control"
                                                                    // maxLength={10}
                                                                    onChange={(e) => {
                                                                        handleChange(e);
                                                                    }}
                                                                />
                                                                {touched.proposedProjectTimeline && errors.proposedProjectTimeline && (
                                                                    <small className="text-danger form-text">
                                                                        {errors.proposedProjectTimeline}
                                                                    </small>
                                                                )}
                                                            </Col>
                                                        </>
                                                    }


                                                    {/* <Col xs={12} sm={12} md={4} lg={4} xl={4} xxl={4} className='mb-2'>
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
                                                    </Col> */}
                                                </Row>
                                            }

                                            <Col xs={12} sm={12} md={3} lg={3} xl={3} xxl={3} className="d-flex justify-content-end">
                                                <Button type="submit" className='me-2'>
                                                    {values?.isEdit ? "Update " : "Save "} </Button>
                                                <Button
                                                    type="button"
                                                    variant="danger"
                                                    onClick={() => {
                                                        setshowModal(false);
                                                    }}
                                                >
                                                    Cancel
                                                </Button>
                                            </Col>
                                        </div>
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
                        <Col xs={12} sm={12}
                            md={11} lg={11} xl={11} xxl={11}>
                            <Modal.Title>
                                Change History
                            </Modal.Title>
                        </Col>
                        <Col xs={12} sm={12} md={1} lg={1} xl={1} xxl={1} className='text-end'>
                            <Button
                                type="button"
                                variant="danger"
                                onClick={() => {
                                    setUpdateHistoryModal(false);
                                }}  >
                                Close
                            </Button>
                        </Col>

                    </Modal.Header>
                    <Modal.Body>
                        <Container className='outer-page-content-container-big-large-withoutstyle'>
                            {
                                updateHistoryData?.length > 0 ?
                                    <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12} >
                                        <REGTable
                                            columns={updateHistoryColumns}
                                            data={updateHistoryData}
                                            pagination={true}
                                            paginationPerPage="10"
                                            persistTableHead={true}
                                        />
                                    </Col>
                                    :
                                    <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12} >
                                        <h5 style={{ textAlign: 'center' }}>There is No History Available For Vision Documents</h5>
                                    </Col>}
                            <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12} className="my-3 text-end">
                                <Button
                                    size='sm'
                                    variant="danger"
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

export default ItemNineMst


