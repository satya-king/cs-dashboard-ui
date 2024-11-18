import React, { useEffect, useState } from 'react'
import FormHeader from '../../Components/Header/FormHeader'
import { Button, Col, Container, Form, Modal, OverlayTrigger, Row, Tooltip, Table } from 'react-bootstrap'
import StickyRowTopStrip from '../../Components/utils/StickyRowTopStrip'
import REGTable from '../Tables/RegularTable'
import { DETAILS_OF_WORK_LENGTH, EDIT_ICON, remaininCharacters, isValidRate, REMOVE_ICON, showNotification, VIEW_ICON, DeleteConfirmationPopupWithIcon, DELETE_ICON, dateFormatStringWithoutTimeStamp, MORE_DETAILS_OF_WORK_LENGTH, isValidNumber } from '../CommonServices/commonFunctions'
import ConfirmationModal from '../CommonServices/ConfirmationDialog'
import { Field, Formik } from 'formik'
import * as Yup from 'yup';
import { BsFillPlusCircleFill } from 'react-icons/bs'
import masterService from '../CommonServices/masterService'
import { useHistory } from 'react-router-dom'
import { FieldArray } from 'formik'
import { ErrorMessage } from 'formik'
import { Article } from 'glamorous'
import { MdClose } from 'react-icons/md'

function NewVisionMst() {
    const [showModal, setshowModal] = useState(false);
    const [showEditModal, setShowEditModal] = useState(false);
    const [show, setShow] = useState(false);
    const [cancelIndex, setCancelIndex] = useState('')
    const [row, setRow] = useState('')
    const [updateHistoryModal, setUpdateHistoryModal] = useState(false);

    const [visionData, setVisionData] = useState([]);
    const [itemSlNoDesc, setItemSlNoDesc] = useState([]);
    const [departments, setDepartments] = useState([]);
    const [visionMaxId, setVisionMaxId] = useState([]);
    const [visionDataALL, setVisionDataALL] = useState([]);
    const [validationCheckDeptIdItemIds, setValidationCheckDeptIdItemIds] = useState([]);

    const [deptFilters, setDeptFilters] = useState('')
    const [filteredData, setFilteredData] = useState([]);
    const [dept, setDept] = useState('all');
    const [itemNameDropDown, setItemNameDropDown] = useState([]);
    const [itemNameDropDownForNames, setItemNameDropDownForNames] = useState([]);

    const deptCode = localStorage.getItem("deptCode")
    const history = useHistory()

    const [initialValues, setInitialValues] = useState({
        itemId: "",
        deptId: "",
        isEdit: false,
        csTxnId: '',
        itemNo: '',
        rows: [{
            itemSlNo: '',
            descStatus: '',
            annexRemarks: ''
        }]
    });


    // const [rows, setRows] = useState([initialValues]);

    const validationSchema = Yup.object().shape({
        itemId: Yup.string().nullable().required("Required"),
        rows: Yup.array().of(
            Yup.object().shape({
                // itemSlNo: Yup.string().nullable().required("Required"),
                // descStatus: Yup.string().nullable().required("Required"),
                // annexRemarks: Yup.string().nullable().required("Required"),
            })
        ).min(1, 'At least one row is required')
    });


    const getDeptNameById = (itemSlNo) => {
        return itemSlNoDesc?.filter(x => x?.itemSlNo == itemSlNo)[0]?.itemDesc || 0
    }
    const getItemNameById = (itemId) => {
        return itemNameDropDownForNames?.filter(x => x?.itemId == itemId)[0]?.itemName || 0
    }
    const [updateHistoryData, setUpdateHistoryData] = useState([]);
    const [modalHeading, setModalHeading] = useState('');
    const getUpdatedHistoryDetails = (csTxnId, heading) => {
        masterService.getUpdatedHistoryDetails(csTxnId, 1).then(res => {
            setUpdateHistoryData(res?.data)
            setModalHeading(heading)
        })
    }
    const columns = [
        {
            id: "S.No",
            width: "5%",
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
            id: "ItemNo",
            width: "5%",
            Header: () => <div style={{ textAlign: "center" }}>Item No</div>,

            Footer: "",
            accessor: (originalRow, index) => originalRow?.itemNo,
            Cell: ({ cell: { value } }) => (
                <div style={{
                    textAlign: "center"

                }}>
                    {value}</div>
            ),
        },
        {
            Header: 'Department',
            width: "30%",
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
            id: "Item Name",
            width: "10%",
            Header: () => <div style={
                { textAlign: "center" }}>Item Name</div>,
            Footer: "",
            accessor: (originalRow, index) => originalRow?.itemId,
            Cell: ({ cell: { value } }) => (
                <div style={{ textAlign: "left" }}>
                    {getItemNameById(value)}</div>
            ),
        },

        {
            id: "Question Description",
            width: "20%",
            Header: () => <div style={{ textAlign: "center" }}>Question Description</div>,
            Footer: "",
            accessor: (originalRow, index) => originalRow?.itemSlNo,
            Cell: ({ cell: { value } }) => (
                <div style={{ textAlign: "left" }}>{getDeptNameById(value)}
                </div>
            ),
        },
        {
            Header: ' Description Status',
            width: "10%",
            accessor: 'descStatus',
            Cell: ({ cell: { value } }) => (< div className="" style={{ textAlign: "center" }}>
                {value == true ? "Yes" :
                    "No"}
            </div>),
        },
        {
            Header: 'Remarks',
            width: "15%",
            accessor: 'annexRemarks',
            Cell: ({ cell: { value } }) => {
                const words = value ? value?.split(' ') : [];
                const shortDescription = words?.slice(0, 2).join(' ');
                const displayDescription = words?.length > 3 ?
                    `${shortDescription}...` :
                    shortDescription;

                return (
                    <OverlayTrigger
                        placement="left"
                        width='10rem'
                        overlay={
                            <Tooltip
                                id={`tooltip-${value}`}>
                                {value}
                            </Tooltip>
                        }
                    >
                        <div className="d-flex align-items-center">
                            {displayDescription ||
                                '-'}
                        </div>
                    </OverlayTrigger>
                );
            },

        },
        {
            id: "View",
            width: "5%",
            Header: () => <div style={
                { textAlign: "center" }}>View</div>,
            accessor: (originalRow, index) => (
                <div style={{
                    textAlign: "center"

                }}>
                    <VIEW_ICON
                        size="20" className="text-primary"
                        onClick={() => {
                            getUpdatedHistoryDetails(originalRow?.csTxnId, originalRow?.priorityItemDesc)
                            setUpdateHistoryModal(true);
                        }} />

                </div>
            ),
            button: true,
        },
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
                        className="text-primary"
                        onClick={() => {
                            onClickEditData(originalRow);
                        }
                        }
                    />

                </div>
            ), button: true,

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
            ), button: true,

        },


    ]
    const updateHistoryColumns = [
        {
            id: "S.No",
            Header: () => <div style={{ textAlign: "center" }
            }>S.No</div>,
            Footer: "",
            accessor: (originalRow, index) => index + 1,
            Cell: ({ cell: { value } }) => (
                <div style={{ textAlign: "center" }
                }>{value}</div>
            ),
        }, {
            Header: 'Updated On',
            accessor: originalRow => dateFormatStringWithoutTimeStamp(originalRow?.deletedOn) || "-",
            Cell: ({ cell: { value } }) => (<div className="text-center"
            >{value}
            </div>),
        },
        {
            id: "Item Name",
            Header: () => <div style={{ textAlign: "center" }}>Item Name
            </div>,
            Footer: "",
            accessor: (originalRow, index) => originalRow?.itemId,
            Cell: ({ cell: { value } }) => (
                <div style={{ textAlign: "left" }}>{
                    getItemNameById(value)}
                </div>
            ),
        },

        {
            id: "Question Description",
            Header: () => <div style={{ textAlign: "center" }}>Question Description</div>,
            Footer: "",
            accessor: (originalRow, index) => originalRow?.itemSlNo,
            Cell: ({ cell: { value } }) => (
                <div style={{ textAlign: "left" }}>{getDeptNameById(value)
                }</div>
            ),
            width: '120px',
        },
        {
            Header: ' Description Status',
            accessor: 'descStatus',
            Cell: ({ cell: { value } }) => (< div className="">
                {value == true ?
                    "Yes" : "No"}
            </div>),
        }, {

            Header: 'Remarks',
            accessor: 'annexRemarks',
            width: 180,
            Cell: ({ cell: { value } }) => {
                const words = value ? value?.split(' ') : [];
                const shortDescription = words?.slice(0, 2).join(' ');

                const displayDescription = words?.length > 3 ? `${shortDescription}...` : shortDescription;

                return (
                    <OverlayTrigger
                        placement="left" width='10rem'

                        overlay={
                            <Tooltip id={`tooltip-${value}`}
                            >
                                {value}
                            </Tooltip>
                        }
                    >
                        <div
                            className="d-flex align-items-center">
                            {displayDescription || '-'}
                        </div>
                    </OverlayTrigger>);

            },
        },


    ];




    const getItemNameDropDown = (deptId) => {
        masterService.getItemNameDropDownWithDeptId(deptId).then((res) => {
            setItemNameDropDown(res?.data);
        });
    };

    const getItemNameDropDownForNames = () => {
        masterService.getItemNameDropDown().then((res) => {
            setItemNameDropDownForNames(res?.data);
        });
    };

    const getItemSlNoDesc = (deptId) => {
        masterService.getItemOneMst(deptId).then((res) => {
            setItemSlNoDesc(res?.data);
        });
    };


    const getVisionMasterData = (deptId) => {
        // masterService.getItemOneMst().then((res) => {
        masterService.getUniqueItemSlNoandItemIdDData(deptId).then((res) => {
            setVisionData(res?.data);
            console.log('getvisiondata', res?.data);
        });
    };
    const getVisionDataMst = (deptId) => {
        masterService.getVisionMasterDataAll(deptId).then((res) => {
            setVisionDataALL(res?.data);
            setFilteredData(res?.data)
            console.log('getvisiondataall', res?.data);
        });
    };
    const getValidationCheckDeptIdItemIds = (deptId) => {
        masterService.getValidationCheckDeptIdItemIds(deptId).then((res) => {
            setValidationCheckDeptIdItemIds(res?.data);
            console.log('Allii-----------trueorfalse', res?.data);
        });
    };
    const getVisionMaxIdId = () => {
        masterService.getVisionMaxIdMst().then((res) => {

            setVisionMaxId(res?.data);
        }
        );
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
    const getFilters = (data) => {
        let departmentFilters = [];
        data.map(x => {
            if (!departmentFilters.includes(x?.deptId))

                departmentFilters.push(x?.deptId)
        })
        setDeptFilters(departmentFilters)
    }

    const sortData = (dept) => {
        if (dept == 'all') {
            setFilteredData(visionDataALL)
        }
        else {
            setFilteredData(visionDataALL?.filter(x => x.deptId == dept))
        }
    }

    const sortDataLoaded = (dept, data) => {
        if (dept == 'all') {
            setFilteredData(data)
        } else {
            setFilteredData(data?.filter(x => x.deptId == dept))
        }
    }


    const onAddClick = (originalRow) => {
        setInitialValues(
            {
                ...initialValues,
                csTxnId: visionMaxId,
                itemId: "",
                deptId: dept,
                annexRemarks: "",
                descStatus: "",
                itemSlNo: "",
                isEdit: false,

            }
        );
        setshowModal(true);
    };
    const onClickEditData = (originalRow) => {
        setInitialValues({
            ...initialValues,
            csTxnId: originalRow?.csTxnId,
            itemId: originalRow?.itemId,
            itemNo: originalRow?.itemNo,
            deptId: originalRow?.deptId,
            annexRemarks: originalRow?.annexRemarks,
            descStatus: originalRow?.descStatus,
            itemSlNo: originalRow?.itemSlNo,
            subItemId: originalRow?.subItemId,
            isEdit: true,
        });
        setShowEditModal(true);
    };

    const onClickSaveData = (values) => {
        let formData = { ...values };
        // values["deptId"] = values?.deptId
        console.log('save values', values)
        let totalField = 0;
        values.rows.forEach(row => {
            row['itemId'] = values?.itemId
            // row['deptId'] = localStorage.getItem('deptCode');
            row['deptId'] = dept
            totalField++;
        });

        if (
            visionData?.filter(x => x.itemId === values.itemId).length === values?.rows?.length &&
            values?.rows?.every(row => {
                const isDescStatusValid = row.descStatus && row.descStatus !== "";
                const isAnnexRemarksValid = row.annexRemarks && row.annexRemarks !== "false";
                return isDescStatusValid && isAnnexRemarksValid;
            })
        ) {
            masterService.saveVisionMaster1(formData).then((res) => {
                if (res?.data?.status === "success") {
                    showNotification("success", res?.data?.message);
                    getVisionDataMst(dept)
                    getValidationCheckDeptIdItemIds(dept)
                    getItemNameDropDown(dept)
                    getVisionMasterData(dept)
                    getItemSlNoDesc(dept)
                    setshowModal(false);
                } else {
                    showNotification("warning", res?.data?.message);
                }
            });
        }
        else {
            showNotification('error', "Please Enter All Fields");
        }
    };

    const onClickUpdateData = (values) => {
        let formData = { ...values };

        masterService.updateVisionSchemeMaster1(values?.csTxnId, formData).then((res) => {
            if (res?.data?.status === "success") {
                showNotification("success", res?.data?.message);
                getVisionDataMst(dept);
                getValidationCheckDeptIdItemIds(dept)
                getItemNameDropDown(dept)
                getVisionMasterData(dept)
                getItemSlNoDesc(dept)
                setShowEditModal(false);
            } else {
                showNotification("warning", res?.data?.message);
            }
        });

    };



    const onClickDeleteData = (csTxId) => {
        masterService.deleteItemOneVisionMaster(csTxId).then(res => {
            if (res?.data?.status === 'success') {
                showNotification("success", res.data.message)
                getVisionDataMst(dept);
                getValidationCheckDeptIdItemIds(dept)
                getItemNameDropDown(dept)
                getVisionMasterData(dept)
            }
            else {
                showNotification("error", res.data.message)
            }
        })
    }


    useEffect(() => {
        getVisionDataMst(deptCode)
        // getVisionMasterData();
        getDeptListMaster();
        getVisionMaxIdId();
        getItemNameDropDownForNames()
        getItemSlNoDesc(dept)
    }, []);
    return (
        <>
            <FormHeader formHeading=""></FormHeader>
            <Container fluid className='outer-page-content-container-big-large-withoutstyle'>
                <Row className='mb-4'>
                    <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12} className="page-titlespacing mb-0 ">
                        <div className="inner-herbpage-service-title-menu m-0">
                            <h1>Vision Documents</h1>
                        </div>
                    </Col>
                </Row>
            </Container>
            <Container className="outer-page-content-container-big-large ">
                <StickyRowTopStrip />
                <Row className="mb-2">
                    <Col xs={12} sm={12} md={4} lg={4} xl={4} xxl={4}>
                        <label class="fw-bold" htmlFor="filter2"> Department :</label>
                        <select
                            className="form-control"
                            name='filter2'
                            onChange={e => {
                                sortData(e.target.value)
                                setDept(e.target.value); getVisionDataMst(e.target.value)
                                getValidationCheckDeptIdItemIds(e.target.value)
                                getItemNameDropDown(e.target.value)
                                getVisionMasterData(e.target.value); getItemSlNoDesc(e.target.value)
                            }}
                            disabled={departments.length == 1}>
                            {departments.length == 1 ?
                                <><option value='all'>{departments.filter(x => x?.deptId == deptCode)[0]?.descriptionLong}</option></>
                                : <><option value='0'>
                                    ALL</option></>
                            }
                            {
                                departments.map(x => <> <option value={x?.deptId}>{x?.descriptionLong}</option>
                                </>)
                            }
                        </select>
                    </Col>
                    <Col xs={12} sm={12} md={6} lg={6} xl={6} xxl={6}></Col>
                    {
                        <Col xs={12} sm={12} md={2} lg={2} xl={2} xxl={2} className='mt-4 d-flex justify-content-end'>
                            <Button
                                variant='success'
                                disabled={dept == 'all' || dept == 0}
                                onClick={() => {
                                    if (validationCheckDeptIdItemIds == true) {
                                        showNotification("error", "Data Already Existed")
                                    }
                                    else {
                                        onAddClick()
                                    }
                                }}>
                                <BsFillPlusCircleFill className='fs-6' />&nbsp;Add Status
                            </Button>
                        </Col>
                    }
                </Row>

                {filteredData?.length > 0 ?
                    <Row className="mt-2">
                        <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                            <REGTable
                                columns={columns}
                                data={filteredData}
                            />
                        </Col>
                    </Row>
                    : <Row>
                        <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                            <h1 className='text-danger p-5' style={{ textAlign: "center" }}>No Data Found</h1>
                        </Col>
                    </Row>
                }

                <Modal
                    aria-labelledby="contained-modal-title-vcenter"
                    centered
                    show={showModal}

                >
                    <Modal.Header><Modal.Title>{initialValues?.isEdit === true ? "Edit Questions " : "Add Questions "}
                    </Modal.Title>
                    </Modal.Header> <Modal.Body>
                        <Container className='outer-page-content-container-big-large-withoutstyle'>
                            <Formik
                                initialValues={initialValues}
                                enableReinitialize={true}
                                validationSchema={validationSchema}
                                onSubmit={(values, { resetForm }) => {

                                    onClickSaveData(values);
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
                                                        value={dept}
                                                        onChange={e => {
                                                            setFieldValue("deptId", dept)
                                                        }}
                                                        disabled
                                                    >
                                                        {departments.length == 1 ? <><option value='all'>{departments
                                                            .filter(x => x?.deptId == deptCode)[0]?.descriptionLong}</option>

                                                        </> : <><option value='all'>
                                                            ALL</option></>}
                                                        {
                                                            departments.map(x => <><option value={x?.deptId}>{x?.descriptionLong}
                                                            </option></>)
                                                        }
                                                    </select>
                                                </Col>
                                                <Col xs={12} sm={12} md={4} lg={4} xl={4} xxl={4}>
                                                    <label htmlFor="itemId">Type Of Item: <span className="text-danger">*</span></label>
                                                    <Field name="itemId">
                                                        {({ field, form }) => (
                                                            <Form.Select
                                                                {...field}
                                                                onChange={(e) => {
                                                                    setFieldValue("itemId", e.target.value)
                                                                    console.log("itemId-----------------", e.target.value)
                                                                }}
                                                                value={values.itemId}>
                                                                <option value="">--Select--</option>
                                                                {itemNameDropDown?.map((option, i) => (<option key={i} value={option?.itemId}> {option?.itemName}</option>
                                                                ))}
                                                            </Form.Select>
                                                        )}

                                                    </Field>
                                                    {touched.itemId && errors.itemId && <small className="text-danger form-text">{errors.itemId}</small>}

                                                </Col>
                                            </Row>

                                            <div className='p-4'>
                                                <>
                                                    <Row className='mt-5'>
                                                        <Table striped bordered hover>
                                                            <thead>
                                                                <tr>
                                                                    <th rowSpan={2}>Sl. No.</th>
                                                                    <th rowSpan={3}>Name of Description</th>
                                                                    <th rowSpan={3}>Description Status</th>
                                                                    {/* {(values?.itemId == "1B") &&
                                                                        <th rowSpan={1}>Enter No</th>
                                                                    } */}
                                                                    <th rowSpan={3}>Remarks</th>
                                                                </tr>
                                                            </thead>
                                                            <tbody>

                                                                <FieldArray
                                                                    name='rows'
                                                                    render={arrayHelpers => (
                                                                        <>
                                                                            {visionData?.filter(x => x.itemId == values.itemId).map((item, index) => (
                                                                                <tr key={index}>
                                                                                    <td>{index + 1}</td>

                                                                                    <td>
                                                                                        <Field
                                                                                            type="text"
                                                                                            className="form-control"
                                                                                            name={`rows.${index}.itemSlNo`}
                                                                                            value={values.rows[index]?.itemSlNo || item.itemDesc}
                                                                                            disabled
                                                                                            style={{ fontSize: '14px', width: '615px' }}
                                                                                        />
                                                                                    </td>

                                                                                    <td>
                                                                                        <Field name={`rows.${index}.descStatus`}>
                                                                                            {({ field, form }) => (
                                                                                                <Form.Select
                                                                                                    {...field}
                                                                                                    onChange={(e) => {
                                                                                                        setFieldValue(`rows.${index}.descStatus`, e.target.value);
                                                                                                    }}
                                                                                                >
                                                                                                    <option value="">--Select--</option>
                                                                                                    <option value="true">Yes</option>
                                                                                                    <option value="false">No</option>
                                                                                                </Form.Select>
                                                                                            )}
                                                                                        </Field>
                                                                                        <small className="text-danger form-text">
                                                                                            <ErrorMessage name={`rows.${index}.descStatus`} />
                                                                                        </small>
                                                                                    </td>
                                                                                    {/* {(values?.itemId == "1B" && values?.rows?.[index]?.descStatus === "true") && ( */}
                                                                                        {/* <td>
                                                                                            <Field
                                                                                                type="text"
                                                                                                className="form-control"
                                                                                                name={`rows.${index}.enterNo`}
                                                                                                value={values.rows[index]?.enterNo}
                                                                                                maxLength = {2}
                                                                                                disabled={values?.itemId == "1B" && values?.rows?.[index]?.descStatus === "false"}
                                                                                                onChange={(e) => {
                                                                                                    if (isValidNumber(e.target.value)) { 
                                                                                                        handleChange(e);
                                                                                                    }
                                                                                                }}
                                                                                                style={{ fontSize: '14px', width: '50px' }}
                                                                                            />
                                                                                        </td> */}
                                                                                    {/* )} */}
                                                                                    <td>
                                                                                        <Form.Control
                                                                                            as="textarea"
                                                                                            rows={3}
                                                                                            name={`rows.${index}.annexRemarks`}
                                                                                            maxLength={MORE_DETAILS_OF_WORK_LENGTH}
                                                                                            onChange={(e) => {
                                                                                                handleChange(e);
                                                                                                setFieldValue(`rows.${index}.annexRemarks`, e.target.value);
                                                                                            }}
                                                                                            style={{ fontSize: '14px', width: '300px' }}
                                                                                        />
                                                                                        <small className="text-danger form-text">
                                                                                            <ErrorMessage name={`rows.${index}.annexRemarks`} />
                                                                                        </small>
                                                                                    </td>
                                                                                </tr>
                                                                            ))}
                                                                        </>
                                                                    )}
                                                                />

                                                            </tbody>
                                                        </Table>
                                                    </Row>
                                                    <Row className='mb-3'>
                                                        <Col xs={12} sm={12} md={9} lg={9} xl={9} xxl={9}></Col>
                                                        <Col xs={12} sm={12} md={3} lg={3} xl={3} xxl={3} className='mt-4 d-flex justify-content-end'>

                                                            {/* <Button variant='success' className='me-2' type='submit'>
                            {finOrgTypeTargetPerform?.length > 0 ? "Update" : "Save"} </Button> */}

                                                        </Col>
                                                    </Row>
                                                </>



                                            </div>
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
                    show={showEditModal} >

                    <Modal.Header>
                        <Modal.Title>
                            Enter the Status </Modal.Title>

                    </Modal.Header>
                    <Modal.Body>
                        <Container
                            className='outer-page-content-container-big-large-withoutstyle'>
                            <Formik
                                initialValues={initialValues} enableReinitialize={true}

                                validationSchema={Yup.object().shape({
                                    itemId: Yup.string().nullable().required("Required"),
                                    itemSlNo: Yup.string().nullable().required("Required"),
                                    descStatus: Yup.string().nullable().required("Required"),
                                    annexRemarks: Yup.string().nullable().required("Required"),
                                })}
                                onSubmit={(values, { resetForm }) => {
                                    onClickUpdateData(values)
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
                                            <Col xs={12} sm={12} md={4} lg={4} xl={4} xxl={4}>
                                                <label htmlFor="deptCodeCode">Department :<span className="text-danger">*</span></label>
                                                <Field name="deptId">
                                                    {({ field, form }) => (
                                                        <Form.Select
                                                            {...field}
                                                            onChange={(e) => {
                                                                handleChange(e)
                                                            }
                                                            }
                                                            disabled
                                                        >
                                                            <option value="">Select</option>
                                                            {departments?.map((option, i) => (
                                                                <option key={i} value={option?.deptId}>{option?.deptId} - {option?.descriptionLong}</option>
                                                            ))}
                                                        </Form.Select>
                                                    )}
                                                </Field>
                                                {touched.deptId && errors.deptId && <small className="text-danger form-text">{errors.deptId}</small>}

                                            </Col>
                                            <Col xs={12} sm={12} md={4} lg={4} xl={4} xxl={4}>
                                                <label htmlFor="itemId">Type Of Item: <span className="text-danger">*</span></label>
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
                                                            {/* <option value="1A">Vision document</option>
                                                            <option value="1B">GSDP Sensitization</option> */}
                                                            {itemNameDropDownForNames?.map((option, i) => (
                                                                <option key={i} value={option?.itemId}>
                                                                    {option?.itemName}</option>
                                                            ))}
                                                        </Form.Select>
                                                    )}

                                                </Field>
                                                {touched.itemId && errors.itemId && <small className="text-danger form-text">{errors.itemId}</small>}
                                            </Col>

                                            <Col xs={12} sm={12} md={4} lg={4} xl={4} xxl={4}>
                                                <label htmlFor="itemSlNo">Item Description: <span className="text-danger">*</span></label>
                                                <Field name="itemSlNo">
                                                    {({ field, form }) => (
                                                        <Form.Select
                                                            {...field}
                                                            onChange={(e) => {
                                                                handleChange(e)
                                                            }}
                                                        >
                                                            <option value="">Select</option>
                                                            {itemSlNoDesc?.filter(x => x.itemId == values.itemId).map((option, i) => (
                                                                <option key={i} value={option?.itemSlNo}>{option?.itemNo} - {option?.itemDesc}
                                                                </option>
                                                            ))}
                                                        </Form.Select>
                                                    )}
                                                </Field>
                                                {touched.itemSlNo && errors.itemSlNo &&
                                                    <small className="text-danger form-text">{errors.itemSlNo}</small>
                                                }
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
                                                            <option value="">--Select--

                                                            </option>
                                                            <option value="true">Yes</option>
                                                            <option value="false">No</option>


                                                        </Form.Select>
                                                    )}
                                                </Field>
                                                {touched.descStatus &&
                                                    errors.descStatus && <small className="text-danger form-text">{errors.descStatus}
                                                    </small>}
                                            </Col>

                                            {/* {
                                                values?.descStatus == 'true' && */}
                                            <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                                                <label class="fw-bold" htmlFor="annexRemarks">
                                                    Remarks:{remaininCharacters(DETAILS_OF_WORK_LENGTH, values?.annexRemarks)}
                                                </label>
                                                <Form.Control
                                                    as="textarea"
                                                    rows={3}
                                                    name="annexRemarks"
                                                    value={values?.annexRemarks}
                                                    className="form-control"
                                                    // maxLength={10}
                                                    onChange={(e) => {
                                                        handleChange(e);
                                                    }}
                                                />
                                                {touched.annexRemarks && errors.annexRemarks && (
                                                    <small className="text-danger form-text">{errors.annexRemarks}</small>
                                                )}
                                            </Col>

                                            {/* } */}

                                        </Row>

                                        <Col xs={12} sm={12} md={3} lg={3}
                                            xl={3} xxl={3} className="m-3">
                                            <Button type="submit">
                                                {values?.isEdit ? "Update " : "Save "}
                                            </Button> &nbsp; &nbsp; &nbsp;

                                            <Button
                                                type="button"
                                                variant="warning"
                                                onClick={() => {
                                                    setShowEditModal(false);
                                                }
                                                }
                                            >
                                                Cancel
                                            </Button>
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
                            <Modal.Title>Change History</Modal.Title>
                        </Col>
                        <Col xs={12} sm={12} md={1} lg={1} xl={1} xxl={1} className='text-end'>
                            <Button
                                variant="secondary"
                                onClick={() => {
                                    setUpdateHistoryModal(false);
                                }}
                            > <MdClose />
                            </Button>
                        </Col>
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

export default NewVisionMst


{/* <Field
                                                                                        type="text"
                                                                                        className="form-control"
                                                                                        name={`rows.${index}.itemSlNo`}
                                                                                        // onChange={(e) => {
                                                                                        //     setFieldValue(`rows.${index}.itemSlNo`, e.target.value); // Update the form value with itemSlNo
                                                                                        // }}
                                                                                        onBlur={() => {

                                                                                        }}
                                                                                        value={values.rows[index]?.itemSlNo || item.itemDesc}

                                                                                        disabled
                                                                                    /> */}

{/* <Field
                                        type="hidden"
                                        name={`rows.${index}.itemSlNo`}
                                        value={item?.itemSlNo}
                                    />
                                    <input type="text" className="form-control" value={item?.itemDesc || ""} readOnly /> */}
{/* <Form.Select
                                            name={`rows.${index}.itemNo`}
                                            value={item?.itemNo}
                                            disabled // Disable user interaction
                                        >
                                            {visionData?.filter(x => x.itemId == values.itemId).map((item, i) => (
                                                <option key={i} value={item?.itemSlNo}>
                                                    {item?.itemDesc}
                                                </option>
                                            ))}
                                        </Form.Select> */}


{/* <td>
                                                                                        <Field
                                                                                            type="text"
                                                                                            className="form-control"
                                                                                            name={`rows.${index}.itemSlNo`}
                                                                                            // onChange={(e) => {
                                                                                            //     setFieldValue(`rows.${index}.itemSlNo`, e.target.value); // Update the form value with itemSlNo
                                                                                            // }}
                                                                                            onBlur={() => {

                                                                                            }}
                                                                                            value={values.rows[index]?.itemSlNo || item.itemDesc}

                                                                                            disabled
                                                                                        />
                                                                                    </td> */}

