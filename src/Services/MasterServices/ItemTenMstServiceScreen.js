import { Field, Formik } from 'formik'
import React, { useEffect, useState } from 'react'
import { Button, Col, Container, Form, Modal, OverlayTrigger, Row, Tooltip } from 'react-bootstrap'
import { BsFillPlusCircleFill } from 'react-icons/bs'
import { MdClose } from 'react-icons/md'
import * as Yup from 'yup'
import FormHeader from '../../Components/Header/FormHeader'
import StickyRowTopStrip from '../../Components/utils/StickyRowTopStrip'
import { dateFormatStringWithoutTimeStamp, EDIT_ICON, isValidNumberWithZero, isValidRate4Decimals, MORE_DETAILS_OF_WORK_LENGTH, PDF_ICON, remaininCharacters, showNotification, VIEW_ICON } from '../CommonServices/commonFunctions'
import masterService from '../CommonServices/masterService'
import REGTable from '../Tables/RegularTable'

function ItemTenMstServiceScreen({ isModal, isHistoryModal, historyDeptCode }) {
    const [showModal, setshowModal] = useState(false);
    const [updateHistoryModal, setUpdateHistoryModal] = useState(false);
    const [departments, setDepartments] = useState([]);
    const [filteredData, setFilteredData] = useState([]);
    const [dept, setDept] = useState(0);
    const [tenItemTypes, setTenItemTypes] = useState([]);
    const [companyTypeData, setCompanyTypeData] = useState([]);
    const [itemTenSize, setItemTenSize] = useState([]);
    const [itemTenDistrictData, setItemTenDistrictData] = useState([]);
    const [itemTenCategory, setItemTenCategory] = useState([]);
    // const [nineProjectTypes, setNineProjectTypes] = useState([]);
    const [itemTenTotalData, setItemTenTotalData] = useState([]);
    const [hiddenColumns, setHiddenColumns] = useState([])
    const [itemIdData, setItemIdData] = useState('0');
    const [title, setTitle] = useState("Review of all investments in the state and employment generation");

    const deptCode = localStorage.getItem("deptCode")
    const isDeptUser = deptCode == 0


    const [initialValues, setInitialValues] = useState({
        csTxnId: "",
        deptId: '',
        companyTypeId: '',
        isEdit: false,
        itemId: "",
        subItemId: "",
        companyUnitName: "",
        subItemIdAdd: "",
        sector: "",
        investmentType: "",
        lineOfActivity: "",
        districtCode: "",
        investmentInCr: "",
        sourceOfLead: "",
        pointOfContact: "",
        employment: "",
        projectSize: "",
        category: "",
        statusRemarks: "",
        status: "",
        discussionsOngoing: "",
        committedRemarks: "",
    });





    const [updateHistoryData, setUpdateHistoryData] = useState([]);
    const [modalHeading, setModalHeading] = useState('');
    const getUpdatedHistoryDetails = (csTxnId, heading) => {
        masterService.getUpdatedHistoryDetails(csTxnId, 10).then(res => {
            setUpdateHistoryData(res?.data)
            setModalHeading(heading)
        })
    }
    const columns = React.useMemo(
        () => [
            {
                id: "S.No ",
                width: "5%",
                Header: () => <div style={{ textAlign: "center" }
                }>
                    S.No</div>,
                Footer: "",
                accessor: (originalRow, index) => index + 1,
                Cell: ({ cell: { value } }) => (
                    <div style={{ textAlign: "center" }
                    }>{value}
                    </div>
                ),
            },
            // {
            //     Header: 'Department',
            //     width: "9%",
            //     accessor: 'deptId',
            //     Cell: ({ cell: { value } }) => (< div
            //         className="">
            //         <b>
            //             {departments?.filter(x => x.deptId == value)[0]?.descriptionLong ||
            //                 "-"}
            //         </b>
            //     </div>),
            // },

            {
                id: "company_unit_name",
                width: "15%",
                Header: () => <div style={{ textAlign: "left" }}>Investor/Company/Unit Name</div>,

                Footer: "",
                accessor: (originalRow, index) => originalRow?.companyUnitName,
                Cell: ({ cell: { value } }) => (
                    <div style={{
                        textAlign: "left"

                    }}>
                        {value || '-'}</div>
                ),
            },

            {
                id: "investment_type",
                width: "10%",
                Header: () => <div style={{ textAlign: "left" }}>Investment Type</div>,

                Footer: "",
                accessor: (originalRow, index) => originalRow?.investmentType,
                Cell: ({ cell: { value } }) => (
                    <div style={{
                        textAlign: "left"

                    }}>
                        {value || '-'}</div>
                ),
            },
            {
                id: "line_of_activity ",
                width: "20%",
                Header: () => <div style={{ textAlign: "left" }}>Line Of Activity
                </div>,
                Footer: "",
                accessor: (originalRow, index) => originalRow?.lineOfActivity,
                Cell: ({ cell: { value } }) => (
                    <div style={{
                        textAlign: "left"
                    }}>
                        {value || '-'}
                    </div>
                ),
            },
            {
                id: "status",
                Header: () => <div style={{ textAlign: "center" }}>Status</div>,
                width: "10%",
                accessor: 'status',
                Cell: ({ cell: { value } }) => (< div className="">
                    <b>                        {value == 0 ? "Not Started" :
                        value == 1 ? "Work in progress" : value == 9 ? "Completed" : value || '-'}
                    </b>
                </div>),
            },
            {
                id: "Status_remarks",
                width: "15%",
                Header: () => <div style={{ textAlign: "left" }}>Status Remarks</div>,

                Footer: "",
                accessor: (originalRow, index) => originalRow?.statusRemarks,
                Cell: ({ cell: { value } }) => (
                    <div style={{
                        textAlign: "left"

                    }}>
                        {value || '-'}</div>
                ),
            },
            {
                id: "remarks",
                width: "15%",
                Header: () => <div style={{ textAlign: "left" }}>Remarks</div>,
                Footer: "",
                accessor: (originalRow, index) => originalRow?.remarks,
                Cell: ({ cell: { value } }) => (
                    <div style={{
                        textAlign: "left"

                    }}>
                        {value || '-'}</div>
                ),
            },

            {
                id: "district_code",
                width: "15%",
                Header: () => <div style={{ textAlign: "left" }}>District</div>,
                Footer: "",
                accessor: (originalRow, index) => originalRow?.districtCode,
                Cell: ({ cell: { value } }) => (
                    <div style={{
                        textAlign: "left"

                    }}>
                        {itemTenDistrictData?.filter(x => x.distId == value)[0]?.distName ||
                            "-"}</div>
                ),
            },

            {
                id: "Investment_in_cr",
                width: "15%",
                Header: () => <div style={{ textAlign: "left" }}>Investment(Rs. Cr)</div>,
                Footer: "",
                accessor: (originalRow, index) => originalRow?.investmentInCr,
                Cell: ({ cell: { value } }) => (
                    <div style={{
                        textAlign: "left"

                    }}>
                        {value || '-'}</div>
                ),
            },

            {
                id: "employment",
                width: "15%",
                Header: () => <div style={{ textAlign: "left" }}>Employment</div>,
                Footer: "",
                accessor: (originalRow, index) => originalRow?.employment,
                Cell: ({ cell: { value } }) => (
                    <div style={{
                        textAlign: "left"

                    }}>
                        {value || '-'}</div>
                ),
            },
            {
                id: "category",
                width: "15%",
                Header: () => <div style={{ textAlign: "left" }}>Category</div>,
                Footer: "",
                accessor: (originalRow, index) => originalRow?.category,
                Cell: ({ cell: { value } }) => (
                    <div style={{
                        textAlign: "left"

                    }}>
                        {value || '-'}</div>
                ),
            },
            {
                id: "sector",
                width: "15%",
                Header: () => <div style={{ textAlign: "left" }}>Sector</div>,
                Footer: "",
                accessor: (originalRow, index) => originalRow?.sector,
                Cell: ({ cell: { value } }) => (
                    <div style={{
                        textAlign: "left"

                    }}>
                        {value || '-'}</div>
                ),
            },

            {
                id: "project_size",
                width: "15%",
                Header: () => <div style={{ textAlign: "left" }}>Size</div>,
                Footer: "",
                accessor: (originalRow, index) => originalRow?.projectSize,
                Cell: ({ cell: { value } }) => (
                    <div style={{
                        textAlign: "left"

                    }}>
                        {value || '-'}</div>
                ),
            },
            {
                id: 'dept_id',
                Header: () => <div style={{ textAlign: "center" }}>	Department/HOD</div>,
                accessor: 'deptId',
                Cell: ({ cell: { value } }) => (< div
                    className=""

                >
                    <b>
                        {departments?.filter(x => x.deptId == value)[0]?.descriptionLong ||
                            "-"}
                    </b>
                </div>),
            },
            {
                id: "company_type_id",
                width: "15%",
                Header: () => <div style={{ textAlign: "left" }}>Company Type</div>,
                Footer: "",
                accessor: (originalRow, index) => originalRow?.companyTypeId,
                Cell: ({ cell: { value } }) => (
                    <div style={{
                        textAlign: "left"

                    }}>
                        {companyTypeData?.filter(x => x.companyTypeId == value)[0]?.companyTypeName ||
                            "-"}

                        {value || '-'}</div>
                ),
            },

            {
                id: "source_of_lead",
                width: "15%",
                Header: () => <div style={{ textAlign: "left" }}>Source of Lead</div>,
                Footer: "",
                accessor: (originalRow, index) => originalRow?.sourceOfLead,
                Cell: ({ cell: { value } }) => (
                    <div style={{
                        textAlign: "left"

                    }}>
                        {value || '-'}</div>
                ),
            },
            {
                id: "point_of_contact",
                width: "15%",
                Header: () => <div style={{ textAlign: "left" }}>Point of Contact</div>,
                Footer: "",
                accessor: (originalRow, index) => originalRow?.pointOfContact,
                Cell: ({ cell: { value } }) => (
                    <div style={{
                        textAlign: "left"

                    }}>
                        {value || '-'}</div>
                ),
            },
            {
                id: "discussions_ongoing",
                width: "15%",
                Header: () => <div style={{ textAlign: "left" }}>Discussions ongoing</div>,
                Footer: "",
                accessor: (originalRow, index) => originalRow?.discussionsOngoing,
                Cell: ({ cell: { value } }) => (
                    <div style={{
                        textAlign: "left"

                    }}>
                        {value || '-'}</div>
                ),
            },
            {
                id: "committed_remarks",
                width: "15%",
                Header: () => <div style={{ textAlign: "left" }}>Committed</div>,
                Footer: "",
                accessor: (originalRow, index) => originalRow?.committedRemarks,
                Cell: ({ cell: { value } }) => (
                    <div style={{
                        textAlign: "left"

                    }}>
                        {value || '-'}</div>
                ),
            },

            {
                id: "View",
                width: "8%",
                Header: () => <div style={{ textAlign: "center" }}>Action</div>,
                accessor: (originalRow, index) => (
                    <div style={{ textAlign: "center" }}>
                        <Button size='sm' variant='primary' className='me-2'>
                            <VIEW_ICON
                                onClick={() => {
                                    getUpdatedHistoryDetails(originalRow?.csTxnId, originalRow?.priorityItemDesc)
                                    setUpdateHistoryModal(true);
                                }} />
                        </Button>
                        {
                            isModal ? <>

                            </> : <>
                                <Button size='sm' variant='warning'>
                                    <EDIT_ICON
                                        onClick={() => {
                                            onClickEditData(originalRow);
                                            setItemIdData(originalRow?.itemId)
                                        }} />
                                </Button>
                            </>
                        }
                    </div>
                ),
                button: true,
            },

            // {
            //     id: "Edit",
            //     width: "5%",
            //     Header: () => <div style={{ textAlign: "center" }}>Edit</div>,
            //     accessor: (originalRow, index) => (<div style={{ textAlign: "center" }}>
            //         <EDIT_ICON
            //             size="20" className="text-primary"
            //             onClick={() => {
            //                 onClickEditData(originalRow);
            //                 setItemIdData(originalRow?.itemId)
            //             }} />
            //     </div>
            //     ),
            //     button: true,
            // },

        ],
        [hiddenColumns]
    )
    const updateHistoryColumns = [
        {
            id: "S.No",
            Header: () => <div style={{ textAlign: "center" }
            }>
                S.No
            </div>,
            Footer: "",
            accessor: (originalRow, index) => index + 1,
            Cell: ({ cell: { value } }) => (
                <div style={{ textAlign: "center" }}>{value}
                </div>
            ),
        },


        {
            Header: 'Updated On',
            accessor: originalRow => dateFormatStringWithoutTimeStamp(originalRow?.deletedOn) || "-",
            Cell: ({ cell: { value } }) => (< div className="text-center"
            >{value}
            </div>),
        }, {
            Header: "Whether Action is Completed", accessor: 'status',
            Cell: ({ cell: { value } }) => (< div className="">
                <b>
                    {value == 0 ? "Not Started" :
                        value == 1 ? "Work in progress" :
                            value == 9 ? "Completed" : value || '-'}
                </b>
            </div>),
        },


        {
            id: " Remarks",
            Header: () => <div style={{ textAlign: "left" }}> Remarks</div>,

            Footer: "",
            accessor: (originalRow, index) => originalRow?.remarks,
            Cell: ({ cell: { value } }) => (
                <div style={{
                    textAlign: "left"

                }}>
                    {value || '-'}</div>
            ),
        },



    ];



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


    const getTenItemTypes = () => {
        masterService.getTenItemTypes().then((res) => {
            setTenItemTypes(res?.data);
        });
    };
    const getCompanyTypeData = () => {
        masterService.getCompanyTypeData().then((res) => {
            setCompanyTypeData(res?.data);
        });
    };
    const getItemTenSize = () => {
        masterService.getItemTenSize().then((res) => {
            setItemTenSize(res?.data);
        });
    };
    const getItemTenDistrictData = () => {
        masterService.getItemTenDistrictData().then((res) => {
            setItemTenDistrictData(res?.data);
        });
    };

    const getItemTenCategory = (itemId) => {
        masterService.getItemTenCategory(itemId).then((res) => {
            setItemTenCategory(res?.data);
        });
    };

    const getItemTenTotalData = () => {
        if (isHistoryModal) {
            masterService.getItemChangeHistory('10', historyDeptCode).then(res => {
                setItemTenTotalData(res?.data);
                // setHiddenColumns(['Category'])
                setFilteredData(res?.data)
                switch (itemIdData) {
                    case '10A':
                        setHiddenColumns([
                            'company_unit_name',
                            'sector',
                            'Investment_in_cr',
                            'source_of_lead',
                            'point_of_contact',
                            'category',
                            'discussions_ongoing',
                            'committed_remarks'
                        ])
                        break;
                    case '10B':
                        setHiddenColumns([
                            'company_unit_name',
                            'sector',
                            'investment_type',
                            'Investment_in_cr',
                            'source_of_lead',
                            'point_of_contact',
                            'project_size',
                            'discussions_ongoing',
                            'committed_remarks'
                        ])
                        break;
                    case '10C':
                        setHiddenColumns([
                            'company_unit_name',
                            'investment_type',
                            'line_of_activity ',
                            'Investment_in_cr',
                            'source_of_lead',
                            'point_of_contact',
                            'project_size',
                            'discussions_ongoing',
                            'committed_remarks'
                        ])
                        break;
                    case '10D':
                        setHiddenColumns([
                            'investment_type',
                            'line_of_activity ',
                            'district_code',
                            'employment',
                            'project_size',
                            'category',
                            'Status_remarks'
                        ])
                        break;
                    default:
                        setHiddenColumns([])
                        break;
                }
            })
        } else {
            masterService.getItemTenTotalData(dept, itemIdData).then((res) => {
                setItemTenTotalData(res?.data);
                // setHiddenColumns(['Category'])
                setFilteredData(res?.data)
                switch (itemIdData) {
                    case '10A':
                        setHiddenColumns([
                            'company_unit_name',
                            'sector',
                            'Investment_in_cr',
                            'source_of_lead',
                            'point_of_contact',
                            'category',
                            'discussions_ongoing',
                            'committed_remarks'
                        ])
                        break;
                    case '10B':
                        setHiddenColumns([
                            'company_unit_name',
                            'sector',
                            'investment_type',
                            'Investment_in_cr',
                            'source_of_lead',
                            'point_of_contact',
                            'project_size',
                            'discussions_ongoing',
                            'committed_remarks'
                        ])
                        break;
                    case '10C':
                        setHiddenColumns([
                            'company_unit_name',
                            'investment_type',
                            'line_of_activity ',
                            'Investment_in_cr',
                            'source_of_lead',
                            'point_of_contact',
                            'project_size',
                            'discussions_ongoing',
                            'committed_remarks'
                        ])
                        break;
                    case '10D':
                        setHiddenColumns([
                            'investment_type',
                            'line_of_activity ',
                            'district_code',
                            'employment',
                            'project_size',
                            'category',
                            'Status_remarks'
                        ])
                        break;
                    default:
                        setHiddenColumns([])
                        break;
                }
            });
        }
        
    };



    const getDistNameById = (id) => {
        return itemTenDistrictData?.filter(x => x?.distId == id)[0]?.distName || "-"
    }

    const getItemNameById = (id) => {
        return tenItemTypes?.filter(x => x?.itemId == id)[0]?.itemName || '-'
    }


    const onAddClick = (originalRow) => {
        getItemTenCategory(itemIdData)
        getItemTenDistrictData()
        getItemTenSize()

        setInitialValues(
            {
                ...initialValues,
                isEdit: false,
                itemId: itemIdData,
                deptId: dept,
                companyTypeId: '',
                subItemId: "",
                companyUnitName: "",
                subItemIdAdd: "",
                sector: "",
                investmentType: "",
                lineOfActivity: "",
                districtCode: "",
                investmentInCr: "",
                sourceOfLead: "",
                pointOfContact: "",
                employment: "",
                projectSize: "",
                category: "",
                statusRemarks: "",
                status: "",
                remarks: '',
                discussionsOngoing: "",
                committedRemarks: "",
            }
        );
        setshowModal(true);
    };
    const onClickEditData = (originalRow) => {
        getItemTenCategory(itemIdData)
        getItemTenDistrictData()
        getItemTenSize()
        setInitialValues({
            ...initialValues,
            csTxnId: originalRow?.csTxnId,
            itemId: originalRow?.itemId || "",
            subItemId: originalRow?.subItemId || "",
            deptId: originalRow?.deptId || "",
            companyTypeId: originalRow?.companyTypeId || "",
            companyUnitName: originalRow?.companyUnitName || "",
            subItemIdAdd: originalRow?.subItemIdAdd || "",
            sector: originalRow?.sector || "",
            investmentType: originalRow?.investmentType || "",
            lineOfActivity: originalRow?.lineOfActivity || "",
            districtCode: originalRow?.districtCode || "",
            investmentInCr: originalRow?.investmentInCr || "",
            sourceOfLead: originalRow?.sourceOfLead || "",
            pointOfContact: originalRow?.pointOfContact || "",
            employment: originalRow?.employment || "",
            projectSize: originalRow?.projectSize || "",
            category: originalRow?.category || "",
            statusRemarks: originalRow?.statusRemarks || "",
            status: originalRow?.status || "",
            remarks: originalRow?.remarks || "",
            discussionsOngoing: originalRow?.discussionsOngoing || "",
            committedRemarks: originalRow?.committedRemarks || "",
            isEdit: true,
        })

        setshowModal(true);

    };

    const onClickSaveData = (values) => {
        let formData = { ...values };
        values["deptId"] = dept;
        values["itemId"] = itemIdData;

        formData = Object.fromEntries(
            Object.entries(formData).filter(([key, value]) => value !== "" && value !== null && value !== undefined)
        );

        if (values?.isEdit) {

            masterService.updateTenItemService(values?.csTxnId, formData).then((res) => {
                if (res?.data?.status === "success") {
                    showNotification("success", res?.data?.message);
                    getItemTenTotalData()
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
                    getItemTenTotalData()
                    setshowModal(false);
                } else {
                    showNotification("warning", res?.data?.message);
                }
            });
        }

    };

    const getItemNameBySchemeName = (code) => {
        masterService.getItemNameBySchemeName(code).then(res => {
            setTitle(res.data)
        })
    }


    useEffect(() => {
        // getNineProjectTypes()
        getTenItemTypes()
        getCompanyTypeData()
        getItemTenTotalData()

        getItemNameBySchemeName(10)
        getItemTenDistrictData()
        getDeptListMaster();




    }, []);


    const getSummaryPdf = () => {
        masterService.getItem10Pdf().then(res => {
            if (res.data) {
                const url = window.URL.createObjectURL(new Blob([res.data], { type: "application/pdf" }));
                let tab = window.open();
                tab.location.href = url;
            }
        });
    };

    return (
        <>
            {
                isModal ? <>

                </> : <>
                    <FormHeader />
                    <Container fluid className='outer-page-content-container-big-large-withoutstyle'>
                        <Row className='mb-4'>
                            <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12} className="page-titlespacing mb-0 ">
                                <div className="inner-herbpage-service-title-menu m-0"> <h1>{title}</h1>
                                </div>
                            </Col>
                        </Row>
                    </Container>
                </>
            }
            <Container className={isModal ? "" : "outer-page-content-container-big-large "}>
                {
                    isModal ? <>

                    </> : <>
                        <StickyRowTopStrip />
                    </>
                }

                <Row className="mb-2">
                    <Col xs={12} sm={12} md={3} lg={3}
                        xl={3} xxl={3}>
                        <label class="fw-bold" htmlFor="filter2"> Department: </label>
                        <select
                            className="form-control"
                            name='filter2'
                            onChange={e => {
                                setDept(e.target.value);
                                // sortData(e.target.value)
                                // if (e.target.value != "" && itemIdData != "") {
                                //     getItemNineTotalData(dept, e.target.value)
                                // }
                            }}
                        // disabled={departments.length == 1}
                        >
                            {departments.length == 1 ?
                                <><option value='0'>{departments.filter(x => x?.deptId == deptCode)[0]?.descriptionLong}
                                </option></>
                                : <><option value='0'>ALL</option></>
                            }

                            {
                                departments.map(x => <>
                                    <option value={x?.deptId}>{x?.descriptionLong}
                                    </option>
                                </>)
                            }
                        </select>
                    </Col>

                    <Col xs={12} sm={12} md={4} lg={4} xl={4} xxl={4}>
                        <label class="fw-bold" htmlFor="filter"> Item: </label>
                        <select
                            className="form-control"
                            name='filter'
                            onChange={e => {
                                setItemIdData(e.target.value);
                            }}
                        >
                            <option value='0'>ALL</option>
                            {tenItemTypes?.map((option, i) => (
                                <option key={i} value={option?.itemId}> {option?.itemName}</option>
                            ))}
                        </select>
                    </Col>
                    <Col xs={12} sm={12} md={3} lg={3} xl={3} xxl={3} style={{ textAlign: 'left', marginTop: '1.5em' }} >
                        <Button variant="success" onClick={() => { getItemTenTotalData() }}>Get</Button>
                    </Col>
                    <Col xs={12} sm={12} md={3} lg={2} xl={2} xxl={2} className='mt-4 d-flex justify-content-end'>
                        {/* <Button
                            variant="warning"
                            className='me-2'
                            onClick={() => { getSummaryPdf() }}>
                            <PDF_ICON /> &nbsp; Detailed
                        </Button> */}
                        {
                            isModal ? <>

                            </> : <>
                                <Button
                                    disabled={dept == 0 || itemIdData == 0}
                                    onClick={() => {
                                        // if (validationCheckDeptIdItemIds == true) {
                                        //     showNotification("error", "Data Already Existed")
                                        // }
                                        // else {
                                        onAddClick()
                                        // }

                                    }} variant='warning'>
                                    <BsFillPlusCircleFill className='me-2 fs-6' />Add
                                </Button>
                            </>
                        }
                    </Col>
                </Row>

                {filteredData?.length > 0 ?
                    <REGTable
                        data={filteredData}
                        columns={columns}
                        hiddenColumns={hiddenColumns}
                    />
                    : <Row>
                        <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                            <h1 className='text-danger p-5' style={{ textAlign: "center" }}>No Data Found

                            </h1>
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
                                                    <label className="fw-bold" htmlFor="filter2"> Department: </label>
                                                    <select
                                                        className="form-control"
                                                        name='filter2'
                                                        value={values?.isEdit ? values?.deptId : dept}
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
                                                            <option value='0'>
                                                                {departments.filter(x => x?.deptId == deptCode)[0]?.descriptionLong}
                                                            </option>
                                                        </> : <><option value='0'>ALL</option></>}
                                                        {
                                                            departments.map(x => <>
                                                                <option value={x?.deptId}>
                                                                    {x?.descriptionLong}</option>
                                                            </>)
                                                        }
                                                    </select>
                                                </Col>



                                                <Col xs={12} sm={12} md={4} lg={4} xl={4} xxl={4}>
                                                    <label htmlFor="itemId">Item: <span className="text-danger">*</span></label>
                                                    <Field name="itemId">
                                                        {({ field, form }) => (
                                                            <Form.Select
                                                                {...field}
                                                                onChange={(e) => {
                                                                    setFieldValue("itemId", e.target.value)

                                                                }}
                                                                value={values?.isEdit ? values.itemId : itemIdData}
                                                                disabled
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

                                                {(values?.deptId == '143' || dept == '143') &&
                                                    <Col xs={12} sm={12} md={4} lg={4} xl={4} xxl={4}>
                                                        <label htmlFor="companyTypeId">Company Type: <span className="text-danger">*</span></label>
                                                        <Field name="companyTypeId">
                                                            {({ field, form }) => (
                                                                <Form.Select
                                                                    {...field}
                                                                    onChange={(e) => {
                                                                        setFieldValue("companyTypeId", e.target.value)

                                                                    }}
                                                                    value={values.companyTypeId}
                                                                >
                                                                    <option value="">--Select--</option>
                                                                    {companyTypeData?.map((option, i) => (
                                                                        <option key={i} value={option?.companyTypeId}> {option?.companyTypeName}</option>
                                                                    ))}
                                                                </Form.Select>
                                                            )}

                                                        </Field>

                                                        {touched.companyTypeId && errors.companyTypeId && <small className="text-danger form-text">{errors.companyTypeId}</small>}

                                                    </Col>
                                                }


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
                                                <Col xs={12} sm={12} md={4} lg={4} xl={4} xxl={4}>
                                                    <label htmlFor="subItemIdAdd">Sub Item Id Add:</label>
                                                    <Field
                                                        type="text"
                                                        name="subItemIdAdd"
                                                        value={values?.subItemIdAdd} className="form-control" maxLength={10}
                                                        onChange={(e) => handleChange(e)}
                                                    />
                                                    {touched.subItemIdAdd && errors.subItemIdAdd && <small className="text-danger form-text">{errors.subItemIdAdd}</small>}
                                                </Col>

                                                <Col xs={12} sm={12} md={4} lg={4} xl={4} xxl={4}>
                                                    <label htmlFor="companyUnitName">{itemIdData == "10D" ? "Investor/Company Name" : "Unit Name"}:<span className="text-danger">*</span></label>
                                                    <Field
                                                        type="text"
                                                        name="companyUnitName"
                                                        value={values?.companyUnitName}
                                                        className="form-control"
                                                        onChange={(e) => {

                                                            handleChange(e);

                                                        }}
                                                    />
                                                    {touched.companyUnitName && errors.companyUnitName && <small className="text-danger form-text">{errors.companyUnitName}</small>}
                                                </Col>

                                                {itemIdData == "10A" &&
                                                    <>
                                                        <Col xs={12} sm={12} md={4} lg={4} xl={4} xxl={4}>
                                                            <label htmlFor="investmentType">Investment Type:<span className="text-danger">*</span></label>
                                                            <Field
                                                                type="text"
                                                                name="investmentType"
                                                                value={values?.investmentType}
                                                                className="form-control"
                                                                onChange={(e) => {

                                                                    handleChange(e);

                                                                }}
                                                            />
                                                            {touched.investmentType && errors.investmentType && <small className="text-danger form-text">{errors.investmentType}</small>}
                                                        </Col>
                                                        <Col xs={12} sm={12} md={4} lg={4} xl={4} xxl={4}>
                                                            <label htmlFor="projectSize">Size: <span className="text-danger">*</span></label>
                                                            <Field name="projectSize">
                                                                {({ field, form }) => (
                                                                    <Form.Select
                                                                        {...field}
                                                                        onChange={(e) => {
                                                                            setFieldValue("projectSize", e.target.value)
                                                                            console.log("projectSize-----------------", e.target.value)
                                                                        }}
                                                                        value={values.projectSize}
                                                                    >
                                                                        <option value="">--Select--</option>
                                                                        {itemTenSize?.map((option, i) => (
                                                                            <option key={i} value={option?.projectSizeId}> {option?.projectSizeName}</option>
                                                                        ))}
                                                                    </Form.Select>
                                                                )}

                                                            </Field>
                                                            {touched.projectSize && errors.projectSize && <small className="text-danger form-text">{errors.projectSize}</small>}

                                                        </Col>

                                                    </>
                                                }



                                                {(itemIdData == "10A" || itemIdData == "10B") &&
                                                    <Col xs={12} sm={12} md={4} lg={4} xl={4} xxl={4}>
                                                        <label htmlFor="lineOfActivity">Line Of Activity:<span className="text-danger">*</span></label>
                                                        <Field
                                                            type="text"
                                                            name="lineOfActivity"
                                                            value={values?.lineOfActivity}
                                                            className="form-control"
                                                            onChange={(e) => {

                                                                handleChange(e);

                                                            }}
                                                        />
                                                        {touched.lineOfActivity && errors.lineOfActivity && <small className="text-danger form-text">{errors.lineOfActivity}</small>}
                                                    </Col>
                                                }
                                                {(itemIdData == "10B" || itemIdData == "10C") &&
                                                    <Col xs={12} sm={12} md={4} lg={4} xl={4} xxl={4}>
                                                        <label htmlFor="category">Category: <span className="text-danger">*</span></label>
                                                        <Field name="category">
                                                            {({ field, form }) => (
                                                                <Form.Select
                                                                    {...field}
                                                                    onChange={(e) => {
                                                                        setFieldValue("category", e.target.value)
                                                                        console.log("category-----------------", e.target.value)
                                                                    }}
                                                                    value={values.category}
                                                                >
                                                                    <option value="">--Select--</option>
                                                                    {itemTenCategory?.map((option, i) => (
                                                                        <option key={i} value={option?.projectCategoryId}> {option?.projectCategoryName}</option>
                                                                    ))}
                                                                </Form.Select>
                                                            )}

                                                        </Field>
                                                        {touched.category && errors.category && <small className="text-danger form-text">{errors.category}</small>}

                                                    </Col>
                                                }



                                                {(itemIdData == "10A" || itemIdData == "10B" || itemIdData == "10C") &&
                                                    <>
                                                        <Col xs={12} sm={12} md={4} lg={4} xl={4} xxl={4}>
                                                            <label htmlFor="districtCode">District : <span className="text-danger">*</span></label>
                                                            <Field name="districtCode">
                                                                {({ field, form }) => (
                                                                    <Form.Select
                                                                        {...field}
                                                                        onChange={(e) => {
                                                                            setFieldValue("districtCode", e.target.value)
                                                                            console.log("districtCode-----------------", e.target.value)
                                                                        }}
                                                                        value={values.districtCode}
                                                                    >
                                                                        <option value="">--Select--</option>
                                                                        {itemTenDistrictData?.map((option, i) => (
                                                                            <option key={i} value={option?.distId}> {option?.distName}</option>
                                                                        ))}
                                                                    </Form.Select>
                                                                )}

                                                            </Field>
                                                            {touched.districtCode && errors.districtCode && <small className="text-danger form-text">{errors.districtCode}</small>}

                                                        </Col>

                                                        <Col xs={12} sm={12} md={4} lg={4} xl={4} xxl={4}>
                                                            <label htmlFor="investmentInCr">Investment(Rs. Cr):<span className="text-danger">*</span></label>
                                                            <Field
                                                                type="text"
                                                                name="investmentInCr"
                                                                value={values?.investmentInCr}
                                                                className="form-control"
                                                                onChange={(e) => {
                                                                    if (isValidNumberWithZero(e.target.value)) { // Assuming isValidNumberWithZero is defined
                                                                        handleChange(e);
                                                                    }
                                                                }}
                                                            />
                                                            {touched.investmentInCr && errors.investmentInCr && <small className="text-danger form-text">{errors.investmentInCr}</small>}
                                                        </Col>
                                                        <Col xs={12} sm={12} md={4} lg={4} xl={4} xxl={4}>
                                                            <label htmlFor="employment">Employment:<span className="text-danger">*</span></label>
                                                            <Field
                                                                type="text"
                                                                name="employment"
                                                                value={values?.employment}
                                                                className="form-control"
                                                                onChange={(e) => {
                                                                    if (isValidNumberWithZero(e.target.value)) {
                                                                        handleChange(e);
                                                                    }
                                                                }}
                                                            />
                                                            {touched.employment && errors.employment && <small className="text-danger form-text">{errors.employment}</small>}
                                                        </Col>
                                                        <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                                                            <label> Status Remarks {remaininCharacters(MORE_DETAILS_OF_WORK_LENGTH, values?.statusRemarks)} :<span className="text-danger">*</span></label>
                                                            <Field as="textarea" name="statusRemarks" value={values?.statusRemarks} className="form-control" maxLength={MORE_DETAILS_OF_WORK_LENGTH} />
                                                            {touched.statusRemarks && errors.statusRemarks && <small className="text-danger form-text">{errors.statusRemarks}</small>}
                                                        </Col>
                                                    </>
                                                }

                                                {(itemIdData == "10C" || itemIdData == "10D") &&
                                                    <Col xs={12} sm={12} md={4} lg={4} xl={4} xxl={4}>
                                                        <label htmlFor="sector">Sector:<span className="text-danger">*</span></label>
                                                        <Field
                                                            type="text"
                                                            name="sector"
                                                            value={values?.sector}
                                                            className="form-control"
                                                            onChange={(e) => {

                                                                handleChange(e);

                                                            }}
                                                        />
                                                        {touched.sector && errors.sector && <small className="text-danger form-text">{errors.sector}</small>}
                                                    </Col>
                                                }
                                            </Row>





                                            <Row className='m-3'>


                                                {(itemIdData == "10A" && itemIdData == "10B") &&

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
                                                {itemIdData == '10D' &&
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
                                                                    if (isValidRate4Decimals(e.target.value)) {
                                                                        handleChange(e);
                                                                    }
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
                                                            <label class="fw-bold" htmlFor="committedRemarks">
                                                                Committed:<span className="text-danger">*</span>
                                                            </label>
                                                            <Field
                                                                type="text"
                                                                name="committedRemarks"
                                                                value={values?.committedRemarks}
                                                                className="form-control"
                                                                // maxLength={10}
                                                                onChange={(e) => {
                                                                    handleChange(e);
                                                                }}
                                                            />
                                                            {touched.committedRemarks && errors.committedRemarks && (
                                                                <small className="text-danger form-text">
                                                                    {errors.committedRemarks}
                                                                </small>
                                                            )}
                                                        </Col>
                                                    </>
                                                }
                                                <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                                                    <label>Remarks {remaininCharacters(MORE_DETAILS_OF_WORK_LENGTH, values?.remarks)} :<span className="text-danger">*</span></label>
                                                    <Field as="textarea" name="remarks" value={values?.remarks} className="form-control" maxLength={MORE_DETAILS_OF_WORK_LENGTH} />
                                                    {touched.remarks && errors.remarks && <small className="text-danger form-text">{errors.remarks}</small>}
                                                </Col>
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
                                            </Row>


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
                                variant="danger"

                                onClick={() => {
                                    setUpdateHistoryModal(false);
                                }}  >

                                Close
                            </Button> </Col>

                    </Modal.Header>
                    <Modal.Body>
                        <Container
                            className='outer-page-content-container-big-large-withoutstyle'>
                            {
                                updateHistoryData?.length > 0 ?
                                    <Col xs={12} sm={12}
                                        md={12} lg={12} xl={12}
                                        xxl={12}
                                    >
                                        <REGTable
                                            pagination={true}
                                            data={updateHistoryData}
                                            columns={updateHistoryColumns}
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
                            <Col xs={12} sm={12} md={12} lg={12} xl={12}
                                xxl={12}
                                className="my-3 text-end">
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

        </>
    )
}

export default ItemTenMstServiceScreen


