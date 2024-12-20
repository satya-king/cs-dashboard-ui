import React, { useEffect, useState } from 'react';
import FormHeader from '../../Components/Header/FormHeader';
import { Button, Col, Container, Modal, Row } from 'react-bootstrap';
import StickyRowTopStrip from '../../Components/utils/StickyRowTopStrip';
import Item8iServiceForm from './Item8iServiceForm';
import { MdClose } from 'react-icons/md';
import { BsFillPlusCircleFill } from 'react-icons/bs';
import REGTable from '../Tables/RegularTable';
import masterService from '../CommonServices/masterService';
import { changeDateFormatForUpdatedOn, EDIT_ICON, VIEW_ICON } from '../CommonServices/commonFunctions';

const Item8iService = ({ isModal, isHistoryModal, historyDeptCode, fromDate, toDate }) => {

    const [title, setTitle] = useState("Review of Financial Position along with FPS");
    const [showModal, setShowModal] = useState(false);
    const [readOnlyMode, setReadOnlyMode] = useState(false);
    const [data, setData] = useState([]);
    const [fieldData, setFieldData] = useState([]);
    const [departments, setDepartments] = useState([]);
    const [secDept, setSecDept] = useState([]);
    const [txnCode, setTxnCode] = useState(null);
    const [maxId, setMaxId] = useState(0);
    const [initialValues, setInitialValues] = useState({
        slNo: maxId,
        secDeptId: "",
        deptId: "",
        centSecScheme: "",

        briefDescOfScheme: "",
        centSchemeCode: "",
        stateLinkSchemeCode: "",
        stateLinkSchemeName: "",
        status: "",

        typeB: [],
        typeC: [],
    })
    const getItemNameBySchemeName = (code) => {
        masterService.getItemNameBySchemeName(code).then(res => {
            setTitle(res.data)
        })
    }

    const getEightMaxSerialNo = () => {
        masterService.getEightMaxSerialNo().then(res => {
            setMaxId(res.data)
        })
    }

    const get8iFields = () => {
        masterService.getItem8iFields().then(res => {
            setFieldData(res.data.itemEightI)
            makeFormData(res.data.itemEightI)
        })
    }

    const makeFormData = (data) => {
        const typeB = []
        const typeC = []
        data['B'].map(x => {
            typeB.push({
                amount: null,
                quantity: null,
                remarks: '',
                fieldId: x?.fieldId
            })
        })
        data['C'].map(x => {
            typeC.push({
                amount: null,
                quantity: null,
                remarks: '',
                fieldId: x?.fieldId
            })
        })
        // console.log('xyz', {
        //     typeB,
        //     typeC
        // });
        setInitialValues({
            ...initialValues,
            slNo: maxId,
            secDeptId: "",
            deptId: "",
            centSecScheme: "",

            briefDescOfScheme: "",
            centSchemeCode: "",
            stateLinkSchemeCode: "",
            stateLinkSchemeName: "",
            status: "",
            typeB,
            typeC,
            isEdit: false
        })
    }

    const deptCode = localStorage.getItem("deptCode")
    const isDeptUser = deptCode == 0

    const onAddClick = () => {
        makeFormData(fieldData)
        setShowModal(true)
    }
    const getSecDept = () => {
        masterService.getSecDept().then(res => {
            setSecDept(res.data)
        })
    }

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

    const getItem8MainData = () => {
        if (isHistoryModal) {
            masterService.getItemChangeHistory('8', historyDeptCode, fromDate, toDate).then(res => {
                setData(res.data)
            })
        } else {
            masterService.getItem8MainData().then(res => {
                setData(res.data)
            })
        }

    }

    const columns = [
        {
            id: "Sl.No.",
            Header: () => <div style={{ textAlign: "center" }}>S.No</div>,
            width: "5%",
            accessor: (originalRow, index) => index + 1,
            Cell: ({ cell: { value } }) => (< div style={{ textAlign: "center" }}>{value}</div>)
        },
        // {
        //     id: "slNo",
        //     Header: () => <div style={{ textAlign: "center" }}>Sl.No.</div>,
        //     accessor: (originalRow, index) => originalRow?.slNo,
        //     Cell: ({ cell: { value } }) => (< div style={{ textAlign: "center" }}>{value}</div>)
        // },
        // {
        //     id: "secDeptId",
        //     Header: () => <div style={{ textAlign: "center" }}>Sec Dept Id</div>,
        //     accessor: (originalRow, index) => originalRow?.secDeptId,
        //     Cell: ({ cell: { value } }) => (< div style={{ textAlign: "center" }}>{value}</div>)
        // },
        {
            id: "secDeptId",
            Header: () => <div style={{ textAlign: "center" }}>	Name of the Secretariat</div>,
            width: "9%",
            accessor: (originalRow, index) => originalRow?.secDeptId,
            Cell: ({ cell: { value } }) => (<div className='fw-6'> {secDept?.filter(x => x.deptId == value)[0]?.deptName || "-"} </div>),
        },
        {
            id: 'Department',
            Header: () => <div style={{ textAlign: "center" }}>	Department/HOD</div>,
            accessor: 'deptId',
            Cell: ({ cell: { value } }) => (< div
                className="">
                <b>
                    {departments?.filter(x => x.deptId == value)[0]?.descriptionLong ||
                        "-"}
                </b>
            </div>),
        },
        // {
        //     id: 'Department',
        //     Header: () => <div style={{ textAlign: "center" }}>Name of the HOD</div>,
        //     accessor: 'deptId',
        //     Cell: ({ cell: { value } }) => (< div className="">
        //         <b>
        //             {departments?.filter(x => x.deptId == value)[0]?.descriptionLong || "-"}
        //         </b>
        //     </div>),
        // },

        {
            id: "centSecScheme",
            Header: () => <div style={{ textAlign: "center" }}>Name of the CSS</div>,
            width: "9%",
            accessor: (originalRow, index) => originalRow?.centralSectorScheme,
            Cell: ({ cell: { value } }) => (< div style={{ textAlign: "left" }}>{value}</div>)
        },
        {
            id: "briefDescOfScheme",
            Header: () => <div style={{ textAlign: "center" }}>Brief Description</div>,
            width: "28%",
            accessor: (originalRow, index) => originalRow?.briefDescriptionOfScheme,
            Cell: ({ cell: { value } }) => (< div style={{ textAlign: "justify" }}>{value}</div>)
        },
        {
            id: "centSchemeCode",
            Header: () => <div style={{ textAlign: "left" }}>Central Scheme Code</div>,
            width: "7%",
            accessor: (originalRow, index) => originalRow?.centralSchemeCode,
            Cell: ({ cell: { value } }) => (< div style={{ textAlign: "left" }}>{value}</div>)
        },

        {
            id: "stateLinkSchemeCode",
            Header: () => <div style={{ textAlign: "left" }}>State Linked Scheme Code</div>,
            width: "7%",
            accessor: (originalRow, index) => originalRow?.stateLinkedSchemeCode,
            Cell: ({ cell: { value } }) => (< div style={{ textAlign: "left" }}>{value}</div>)
        },
        {
            id: "stateLinkSchemeName",
            Header: () => <div style={{ textAlign: "left" }}>Name of the State Linked Scheme</div>,
            accessor: (originalRow, index) => originalRow?.stateLinkedSchemeName,
            Cell: ({ cell: { value } }) => (< div style={{ textAlign: "left" }}>{value}</div>)
        },
        {
            id: "status",
            Header: () => <div style={{ textAlign: "left" }}>Present Status of Work</div>,
            width: "8%",
            accessor: (originalRow, index) => originalRow?.status,
            Cell: ({ cell: { value } }) => (< div style={{ textAlign: "left" }}>{value == 1 ? "Stalled" : "Restarted"}</div>)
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
            Header: () => <div style={{ textAlign: "center" }}>Action</div>,
            width: "8%",
            accessor: (originalRow, index) => (
                <>
                    <Button size='sm' variant='primary' className='me-2'>
                        <VIEW_ICON
                            onClick={() => {
                                // console.log('xyz', originalRow);
                                setReadOnlyMode(true)
                                setTxnCode(originalRow)
                                setShowModal(true);
                                // getUpdatedHistoryDetails(originalRow?.csTxnId, originalRow?.priorityItemDesc)
                                // setUpdateHistoryModal(true);
                            }}
                        />
                    </Button>
                    <>
                        {
                            isModal ? <>
                            </> : <>
                                <Button size='sm' variant='warning'>
                                    <EDIT_ICON
                                        onClick={() => {
                                            // console.log('xyz', originalRow);
                                            setTxnCode(originalRow)
                                            setShowModal(true);
                                            // getUpdatedHistoryDetails(originalRow?.csTxnId, originalRow?.priorityItemDesc)
                                            // setUpdateHistoryModal(true);
                                        }}
                                    />
                                </Button>
                            </>
                        }
                    </>
                </>
            ),
        },

        // {
        //     id: "Edit",
        //     Header: () => <div style={{ textAlign: "center" }}>Edit</div>,
        //     accessor: (originalRow, index) => (
        //         <>
        //             {
        //                 isModal ? <>
        //                 </> : <>
        //                     <Button className='me-2' size='sm' variant='warning'>
        //                         <EDIT_ICON
        //                             onClick={() => {
        //                                 // console.log('xyz', originalRow);
        //                                 setTxnCode(originalRow)
        //                                 setShowModal(true);
        //                                 // getUpdatedHistoryDetails(originalRow?.csTxnId, originalRow?.priorityItemDesc)
        //                                 // setUpdateHistoryModal(true);
        //                             }}
        //                         />
        //                     </Button>
        //                 </>
        //             }

        //         </>
        //     ),
        // },

        // {
        //     id: "View",
        //     Header: () => <div style={{ textAlign: "center" }}>View</div>,
        //     accessor: (originalRow, index) => (
        //         <div style={{ textAlign: "center" }}>
        //             <VIEW_ICON
        //                 size="20"
        //                 className="text-primary"
        //                 onClick={() => {
        //                     // console.log('xyz', originalRow);
        //                     setReadOnlyMode(true)
        //                     setTxnCode(originalRow)
        //                     setShowModal(true);
        //                     // getUpdatedHistoryDetails(originalRow?.csTxnId, originalRow?.priorityItemDesc)
        //                     // setUpdateHistoryModal(true);
        //                 }}
        //             />
        //         </div>
        //     ),
        //     button: true,
        // },
    ]

    useEffect(() => {
        getItem8MainData()
        getDeptListMaster()
        getSecDept()
        get8iFields()
        getItemNameBySchemeName("8(i)");
        getEightMaxSerialNo()
    }, [])

    const afterSave = () => {
        getItem8MainData()
        get8iFields()
        setShowModal(false)
        setReadOnlyMode(false)
        getEightMaxSerialNo()
    }

    return (
        <>
            {
                isModal ? <>

                </> : <>
                    <FormHeader />
                    <Container fluid className='outer-page-content-container-big-large-withoutstyle'>
                        <Row className='mb-4'>
                            <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12} className="page-titlespacing mb-0 ">
                                <div className="inner-herbpage-service-title-menu m-0">
                                    <h1 className=''>{title}</h1>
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

                        <Row className="mb-2">
                            <Col xs={12} sm={12} md={4} lg={12} xl={12} xxl={12} className='d-flex justify-content-end'>
                                <Button onClick={() => {
                                    setTxnCode({})
                                    get8iFields()
                                    onAddClick()
                                }} variant='warning'>
                                    <BsFillPlusCircleFill className='fs-6' />&nbsp;Add
                                </Button>
                            </Col>
                        </Row>
                    </>
                }

                <Row>
                    <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                        <REGTable columns={columns} data={data} />
                    </Col>
                </Row>


                <Modal size="lg"
                    aria-labelledby="contained-modal-title-vcenter"
                    centered
                    show={showModal}
                >
                    <Modal.Header>
                        <Col xs={12} sm={12} md={11} lg={11} xl={11} xxl={11} >
                            <Modal.Title>
                                {initialValues?.isEdit ? 'Update' : 'Add'} {title}
                            </Modal.Title>
                        </Col>
                        <Col xs={12} sm={12} md={1} lg={1} xl={1} xxl={1} className='text-end'>
                            <Button
                                type="button"
                                variant="danger"
                                onClick={() => {
                                    setReadOnlyMode(false)
                                    setShowModal(false);
                                }}
                            >
                                Close
                            </Button>
                        </Col>
                    </Modal.Header>

                    <Modal.Body>
                        <Item8iServiceForm
                            txnCode={txnCode?.csTxnId}
                            secDept={secDept}
                            data={fieldData}
                            initialValues={initialValues}
                            setInitialValues={setInitialValues}
                            mainData={txnCode}
                            afterSave={afterSave}
                            view={readOnlyMode}
                            setReadOnlyMode={setReadOnlyMode}
                        />
                    </Modal.Body>
                </Modal>

            </Container >

        </>)

}
export default Item8iService;
