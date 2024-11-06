import React, { useEffect, useState } from 'react'
import FormHeader from '../../Components/Header/FormHeader'
import { Button, Col, Container, Form, Modal, OverlayTrigger, Row, Tooltip, } from 'react-bootstrap'
import StickyRowTopStrip from '../../Components/utils/StickyRowTopStrip'
import REGTable from '../Tables/RegularTable'
import { DETAILS_OF_WORK_LENGTH, EDIT_ICON, remaininCharacters, REMOVE_ICON, showNotification } from '../CommonServices/commonFunctions'
import ConfirmationModal from '../CommonServices/ConfirmationDialog'
import { Field, Formik } from 'formik'
import * as Yup from 'yup';
import { BsFillPlusCircleFill } from 'react-icons/bs'
import masterService from '../CommonServices/masterService'

function VisionMaster() {
    const [showModal, setshowModal] = useState(false);
    const [show, setShow] = useState(false);
    const [cancelIndex, setCancelIndex] = useState('')
    const [row, setRow] = useState('')

    const [visionData, setVisionData] = useState([]);
    const [departments, setDepartments] = useState([]);
    const [visionMaxId, setVisionMaxId] = useState([]);
    const [visionDataALL, setVisionDataALL] = useState([]);

    const [deptFilters, setDeptFilters] = useState('')
    const [filteredData, setFilteredData] = useState([]);
    const [dept, setDept] = useState('all');

    const deptCode = localStorage.getItem("deptCode")

    const [initialValues, setInitialValues] = useState({
        csTxnId: "",
        itemId: "",
        deptId: deptCode,
        annexRemarks: "",
        descStatus: "",
        itemSlNo: "",
        isEdit: false,
    })
    const getDeptNameById = (itemSlNo) => {
        return visionData?.filter(x => x?.itemSlNo == itemSlNo)[0]?.itemDesc || 0
    }

    const columns = [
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
            id: "ItemNo",
            Header: () => <div style={{ textAlign: "center" }}>Item No</div>,

            Footer: "",
            accessor: (originalRow, index) => originalRow?.itemNo,
            Cell: ({ cell: { value } }) => (
                <div style={{ textAlign: "center" }}>{value}</div>
            ),
        },
        {
            id: "Item Name",
            Header: () => <div style={{ textAlign: "center" }}>Item Name</div>,
            Footer: "",
            accessor: (originalRow, index) => originalRow?.itemId == '1A' ? "Vision document" : "GSDP Sensitization",
            Cell: ({ cell: { value } }) => (
                <div style={{ textAlign: "left" }
            }>{value}</div>
            ),
        },
        {
            Header: 'Department',
            accessor: 'deptId',
            Cell: ({ cell: { value } }) => (
            < div className="">
                <b>
                    {departments?.filter(x => x.deptId == value)[0]?.descriptionLong ||
                     "-"}
                </b>
            </div>
            ),
        },
        {
            id: "Question Description",
            Header: () => <div 
            style={{ textAlign: "center" }}>Question Description</div>,
            Footer: "",
            accessor: (originalRow, index) => originalRow?.itemSlNo,
            Cell: ({ cell: { value } }) => (
                <div style={{ textAlign: "left" }}>{getDeptNameById(value)}</div>
            ),
        },
        {
            Header: ' Description Status',
            accessor: 'descStatus',
            Cell: ({ cell: { value } }) => (
                <div> {value == true ? "Yes" : "No"} 
                </div>
            ),
        },
        {
            Header: 'Remarks',
            accessor: 'annexRemarks',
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
                    </OverlayTrigger> );
               
            },
        },

        {
            id: "Action",
            Header: () => <div 
            style={{ textAlign: "center" }}>Action
            </div>,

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
                    <REMOVE_ICON size="20" className="text-danger" 
                    onClick={() => {
                        setRow(originalRow)
                        setCancelIndex(index)
                        setShow(true)
                    }} 
                    />
                </div>
            ),
            button: true,
        }, ]

   


    const getVisionMasterData = () => {
        masterService.getItemOneMst().then((res) => {
            setVisionData(res?.data);
            console.log('getvisiondata', res?.data);
            // getFilters(res?.data)
            // if (deptCode == 0)
            //     sortDataLoaded(dept, res?.data)
            // else
            //     sortDataLoaded(deptCode, res?.data)
        });
    };
    const getVisionDataMst = () => {
        masterService.getVisionMasterDataAll().then((res) => {
            setVisionDataALL(res?.data);
            setFilteredData(res?.data)
            console.log('getvisiondataall', res?.data);
        });
    };
    const getVisionMaxIdId = () => {
        masterService.getVisionMaxIdMst().then((res) => {
            setVisionMaxId(res?.data);
        });
    };
    const getDeptListMaster = () => {
        if (deptCode == 0) 
            {
            masterService.getDeptListMaster().then(res => {

                setDepartments(res.data)
            })
        } else 
        {
            masterService.getDeptListMasterByCode(deptCode).then(res => {
                setDepartments(res.data)
            }) }
       
    }
    const getFilters = (data) => {
        let departmentFilters = [];
        data.map(x => {

            if (!departmentFilters.includes(x?.deptId))
                departmentFilters.push(x?.deptId)
        }
    )
        setDeptFilters(departmentFilters)
    }

    const sortData = (dept) => {
        if (dept == 'all') 
            {
            setFilteredData(visionDataALL)
        } 
        else 
        {
            setFilteredData(visionDataALL?.filter(x => x.deptId == dept))
        } }
   

    const sortDataLoaded = (dept, data) => {
        if (dept == 'all') {
            setFilteredData(data)
        } else {
            setFilteredData(data?.filter(x => x.deptId == dept))
        }
    }
    const onAddClick = (originalRow) => {
        getVisionDataMst()
        setInitialValues({
            ...initialValues,
            csTxnId: visionMaxId,
            itemId: "",
            deptId: deptCode,
            annexRemarks: "",
            descStatus: "",
            itemSlNo: "",
            isEdit: false,

        });
        setshowModal(true);
    };
    const onClickEditData = (originalRow) => {
        setInitialValues({
            ...initialValues,
            csTxnId: originalRow?.csTxnId,
            itemId: originalRow?.itemId,
            deptId: originalRow?.deptId,
            annexRemarks: originalRow?.annexRemarks,
            descStatus: originalRow?.descStatus,
            itemSlNo: originalRow?.itemSlNo,
            subItemId: originalRow?.subItemId,
            isEdit: true,
        });
        setshowModal(true);
    };
    const onClickDeleteData = () => {
        setShow(false)
        let array = [...visionDataALL]
        // masterService.DeleteEarlierMaster(row?.csTxnId).then(res => {
        //     if (res?.data?.status === 'success') {
        //         showNotification("success", res.data.message)
        //         getEarlierData()
        //     }
        //     else {
        //         showNotification("error", res.data.message)
        //     }
        // })
    }
    const onClickSaveData = (values) => {
        let formData = {
            ...values
        };
        console.log('save values', values);
        formData["itemNo"] = visionData.filter(X => X.itemSlNo == values?.itemSlNo)[0].itemNo
        if (values?.isEdit) {
            masterService.updateVisionSchemeMaster(values?.csTxnId, formData).then((res) => {
                if (res?.data?.status === "success") {
                    showNotification("success", res?.data?.message);
                    getVisionDataMst();
                    setshowModal(false);
                } else {
                    showNotification("warning", res?.data?.message);
                }
            });
        } else {
            masterService.saveVisionMaster(formData).then((res) => {
                if (res?.data?.status === "success") {
                    showNotification("success", res?.data?.message);
                    getVisionDataMst()
                    setshowModal(false);
                } else {
                    showNotification("warning", res?.data?.message);
                }
            });
        }
    };

    useEffect(() => {
        getVisionMasterData();
        getDeptListMaster();
        getVisionMaxIdId();
        getVisionDataMst();
    }, []);
    return (
        <>
            <FormHeader formHeading=""></FormHeader>
            <Container fluid className='outer-page-content-container-big-large-withoutstyle'>
                <Row className='mb-4'>
                    <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12} className="page-titlespacing mb-0 ">
                        <div className="inner-herbpage-service-title-menu m-0">
                            <h1></h1>
                        </div>
                    </Col>
                </Row>
            </Container>
            <Container className="outer-page-content-container-big-large ">
                <StickyRowTopStrip />

                <Row >
                    <Col xs={12} sm={12} 
                    md={4} lg={4} xl={4} xxl={4}>
                        <label className="fw-bold" htmlFor="filter2">
                             Department: </label>
                        <select
                            className="form-control"
                            name='filter2'
                            onChange={e => 
                                {
                                sortData(e.target.value)
                                setDept(e.target.value);
                            }}
                            disabled={departments.length == 1

                            }
                        >
                            {departments.length == 1 ? <><option value='all'>
                                {departments.filter(x => x?.deptId == deptCode)[0]?.descriptionLong}</option></> : <>
                                <option value='all'>ALL</option></>}
                            {
                                departments.map(x => <>
                                    <option value={x?.deptId}>{x?.descriptionLong}

                                    </option>
                                </>)
                            }
                        </select>
                    </Col>

                    <Col xs={12} sm={12} md={6}
                     lg={6} xl={6} xxl={6}>

                     </Col>
{/* 
                    <Col xs={12} sm={12} md={2} lg={2} xl={2} xxl={2}>
                        <Button variant='warning' onClick={() => { onAddClick() }} style={{ float: 'right' }}>
                            <BsFillPlusCircleFill /> Enter the Status
                        </Button>
                    </Col> */}
                </Row>


                {/* table data */}
                <Row className="mt-2">
                    <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                        <REGTable
                            columns={columns}
                            data={filteredData}
                        />
                    </Col>
                </Row>
                <Modal
                    size="xl"
                    aria-labelledby="contained-modal-title-vcenter"
                    centered
                    show={showModal}
                >
                    <Modal.Header>
                        <Modal.Title>
                            {initialValues?.isEdit === true ? "Edit the Status " : "Enter the Status"}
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
                                        <Row className="mb-3">
                                            {/* <Col xs={12} sm={12} md={4} lg={4} xl={4} xxl={4}>
                                                <label class="fw-bold" htmlFor="csTxnId">
                                                    Txn ID:<span className="text-danger">*</span>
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
                                                {touched.csTxnId && errors.csTxnId && (
                                                    <small className="text-danger form-text">
                                                        {errors.csTxnId}
                                                    </small>
                                                )}
                                            </Col> */}
                                            {/* <Col xs={12} sm={12} md={4} lg={4} xl={4} xxl={4}>
                                                <label htmlFor="itemType">Type Of Item: 
                                                <span className="text-danger">*</span>
                                                </label>
                                                <Field name="itemType">
                                                    {({ field, form }) => (
                                                        <Form.Select
                                                            {...field}
                                                            onChange={(e) => {

                                                                handleChange(e)
                                                            }
                                                                }

                                                        >
                                                            <option value="">Select</option>
                                                            {visionData?.map((option, i) => (
                                                                <option key={i} 
                                                                value={option?.itemId}>{option?.itemId}-{option?.itemName}</option>
                                                            ))}
                                                        </Form.Select>
                                                    )}
                                                </Field>
                                                {touched.itemType && errors.itemType &&
                                                 <small className="text-danger form-text">{errors.itemType}</small>}

                                            </Col> */}
                                            <Col xs={12} sm={12} md={4} lg={4} xl={4} 
                                            xxl={4}>
                                                <label htmlFor="deptCodeCode">Department: 
                                                    <span className="text-danger">*</span></label>
                                                <Field name="deptId">
                                                    {({ field, form }) => (
                                                        <Form.Select
                                                            {...field}
                                                            onChange={(e) => {
                                                                handleChange(e)
                                                            }}
                                                            disabled={departments.length == 1}
                                                        >
                                                            <option value="">Select</option>
                                                            {departments?.map((option, i) => (
                                                                <option key={i} value={option?.deptId}>
                                                                    {option?.deptId} - {option?.descriptionLong}</option>
                                                            ))}
                                                        </Form.Select>
                                                    )}
                                                </Field>
                                                {touched.deptId && errors.deptId && <small 
                                                className="text-danger form-text">{errors.deptId}</small>}

                                            </Col>
                                            <Col xs={12} sm={12} md={4} lg={4} xl={4} 
                                            xxl={4}>
                                                <label htmlFor="itemId">Type Of Item: <span className="text-danger">*
                                                    </span></label>
                                                <Field name="itemId">
                                                    {({ field, form }) => (
                                                        <Form.Select
                                                            {...field}
                                                            onChange={(e) => {
                                                                setFieldValue("itemId", 
                                                                    e.target.value)
                                                            }}
                                                            value={values.itemId}
                                                        >
                                                            <option value="">--Select--</option>
                                                            <option value="1A">Vision document

                                                            </option>
                                                            <option value="1B">GSDP Sensitization

                                                            </option>
                                                        </Form.Select>
                                                    )}

                                                </Field>
                                                {touched.itemId && errors.itemId && <small className="text-danger form-text">
                                                    {errors.itemId}</small>}

                                            </Col>

                                            <Col xs={12} sm={12} md={4} lg={4} 
                                            xl={4} xxl={4}>
                                                <label htmlFor="itemSlNo">Item Description: 
                                                    <span className="text-danger">*</span>
                                                    </label>
                                                <Field name="itemSlNo">
                                                    {({ field, form }) => (
                                                        <Form.Select
                                                            {...field}
                                                            onChange={(e) => {

                                                                handleChange(e)
                                                            }}

                                                        >
                                                            <option value="">Select</option>
                                                            {visionData?.filter(x => x.itemId == values.itemId).map((option, i) => (
                                                                <option key={i} value={option?.itemSlNo}>{option?.itemNo} - {option?.itemDesc}</option>
                                                            ))}
                                                        </Form.Select>
                                                    )}
                                                </Field>
                                                {touched.itemSlNo && errors.itemSlNo &&
                                                 <small className="text-danger form-text">{errors.itemSlNo}</small>}

                                            </Col>
                                        </Row>

                                        <Row>
                                            <Col xs={12} sm={12} md={4} lg={4} xl={4} xxl={4}>
                                                <label class="fw-bold" htmlFor='descStatus'>Description Status :<span className="text-danger">*</span></label>
                                                <Field name="descStatus">
                                                    {({ field, form }) => (
                                                        <Form.Select
                                                            {...field}
                                                            onChange={(e) => {
                                                                setFieldValue("descStatus", e.target.value)
                                                            }}
                                                        >
                                                            <option value="">--Select--</option>
                                                            <option value="true">Yes</option>
                                                            <option value="false">No</option>


                                                        </Form.Select>
                                                    )}
                                                </Field>
                                                {touched.descStatus && errors.descStatus && <small className="text-danger form-text">{errors.descStatus}</small>}
                                            </Col>

                                            {
                                                values?.descStatus == 'true' &&
                                                <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                                                    <label class="fw-bold" htmlFor="annexRemarks">
                                                        Remarks:{remaininCharacters(DETAILS_OF_WORK_LENGTH, values?.annexRemarks)}
                                                    </label>
                                                    <Form.Control as="textarea" rows={3}
                                                        name="annexRemarks"
                                                        value={values?.annexRemarks}
                                                        className="form-control"
                                                        // maxLength={10}
                                                        onChange={(e) => {
                                                            handleChange(e);
                                                        }}
                                                    />
                                                    {touched.annexRemarks && errors.annexRemarks && (
                                                        <small className="text-danger form-text">
                                                            {errors.annexRemarks}
                                                        </small>
                                                    )}
                                                </Col>

                                            }

                                        </Row>
                                        <Col xs={12} sm={12} md={3} 
                                        lg={3} xl={3} xxl={3} 
                                        className="m-3">
                                            <Button type="submit">
                                                {values?.isEdit ? "Update " : "Save "}
                                            </Button>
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
                                            </Button> </Col>
                                       

                                    </form> )}
                               
                            </Formik>
                        </Container> </Modal.Body>
                   
                </Modal>
            </Container>
            <ConfirmationModal show={show} 
            message="Are you sure want to proceed?" 
            cancel={() => setShow(false)

            }
                confirm={() => {
                    onClickDeleteData()
                }} />
           
        </>
    )
}

export default VisionMaster