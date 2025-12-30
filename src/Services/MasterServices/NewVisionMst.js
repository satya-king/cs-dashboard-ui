import { Popconfirm } from 'antd'
import { ErrorMessage, Field, FieldArray, Formik } from 'formik'
import React, { useEffect, useState } from 'react'
import { Button, Col, Container, Form, Modal, OverlayTrigger, Row, Table, Tooltip } from 'react-bootstrap'
import { BsFillPlusCircleFill } from 'react-icons/bs'
import { MdClose } from 'react-icons/md'
import { useHistory } from 'react-router-dom'
import * as Yup from 'yup'
import FormHeader from '../../Components/Header/FormHeader'
import StickyRowTopStrip from '../../Components/utils/StickyRowTopStrip'
import { ADD_ICON, changeDateFormatForUpdatedOn, dateFormatStringWithoutTimeStamp, DELETE_ICON, DeleteConfirmationPopupWithIcon, DETAILS_OF_WORK_LENGTH, EDIT_ICON, isValidNumber, isValidNumberWithZero, MORE_DETAILS_OF_WORK_LENGTH, remaininCharacters, showNotification, VIEW_ICON } from '../CommonServices/commonFunctions'
import masterService from '../CommonServices/masterService'
import REGTable from '../Tables/RegularTable'
import { Del } from 'glamorous'

function NewVisionMst({ isHistoryModal, historyDeptCode, fromDate, toDate }) {
    const [showModal, setshowModal] = useState(false);
    const [itemSlNoData, setItemSlNoData] = useState("");
    const [enterNoOfFieldsModal, setEnterNoOfFieldsModal] = useState(false);
    const [showEditModal, setShowEditModal] = useState(false);
    const [updateHistoryModal, setUpdateHistoryModal] = useState(false);
    const [showIndicators, setShowIndicators] = useState(false);
    const [indicatorsForShow, setIndicatorsForShow] = useState([]);
    const [visionData, setVisionData] = useState([]);
    const [itemSlNoDesc, setItemSlNoDesc] = useState([]);
    const [departments, setDepartments] = useState([]);
    const [visionMaxId, setVisionMaxId] = useState([]);
    const [noOfIndicatorsData, setNoOfIndicatorsData] = useState([]);
    const [visionDataALL, setVisionDataALL] = useState([]);
    const [validationCheckDeptIdItemIds, setValidationCheckDeptIdItemIds] = useState([]);

    const [deptFilters, setDeptFilters] = useState('')
    const [filteredData, setFilteredData] = useState([]);
    const [dept, setDept] = useState(0);
    const [itemNameDropDown, setItemNameDropDown] = useState([]);
    const [itemNameDropDownForNames, setItemNameDropDownForNames] = useState([]);

    const deptCode = localStorage.getItem("deptCode")
    const isDeptUser = deptCode == 0
    const [hiddenColumns, setHiddenColumns] = useState(isDeptUser ? [] : ["Delete"])
    const history = useHistory();

    const [initialValues, setInitialValues] = useState({
        itemId: "",
        deptId: "",
        isEdit: false,
        csTxnId: '',
        itemNo: '',
        rows: [{
            itemSlNo: '',
            descStatus: '',
            annexRemarks: '',
        }]
    });
    const [editInitialValues, setEditInitialValues] = useState({
        isEdit: false,
        itemId: "",
        itemSlNo: "",
        descStatus: "",
        annexRemarks: "",
        noOfIndicators: null,
    });
    const [initialValuesForEnterNoOfFields, setInitialValuesForEnterNoOfFields] = useState({
        isEdit: false,
        deptId: '',
        itemSlNo: '',
        noOfIndicators: '',
        rows: [
            { noOfFields: [] },
        ]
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

    const validSchemaForNoOfFields = Yup.object().shape({
        noOfFields: Yup.array().of(
            Yup.object().shape({
                // noOfFields: Yup.string().required('This field is required'),
            })
        ).min(1, 'At least one field is required')
    })
        ;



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
            Header: () => <div style={{ textAlign: "center" }}>S.No</div>,
            Footer: "",
            accessor: (originalRow, index) => index + 1,
            Cell: ({ cell: { value } }) => (
                <div style={{ textAlign: "center" }}>
                    {value}</div>
            ),
        },
        // {
        //     id: "ItemNo",
        //     width: "5%",
        //     Header: () => <div style={{ textAlign: "center" }}>Item No</div>,
        //     Footer: "",
        //     accessor: (originalRow, index) => originalRow?.itemNo,
        //     Cell: ({ cell: { value } }) => (
        //         <div style={{ textAlign: "center" }}> {value}</div>
        //     ),
        // },
        {
            Header: 'Department',
            width: "20%",
            accessor: 'deptId',
            Cell: ({ cell: { value } }) => (
                <div className="fw-6"> {departments?.filter(x => x.deptId == value)[0]?.descriptionLong || "-"} </div>),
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
            Cell: ({ cell: { value }, row }) => (< div className="" style={{ textAlign: "center" }}>
                {value == true ?
                    <>
                        Yes
                        {((row?.original.itemSlNo == 5) || (row?.original.itemSlNo == 6)) ?
                            <>
                                &nbsp;-&nbsp;
                                <button
                                    className={(row?.original?.indicatorsList == '-' ? 0 : (row?.original.noOfIndicators || 0)) == 0 ? "" : "hover-color"}
                                    type="button"
                                    style={{ border: "none", backgroundColor: "transparent" }}
                                    onClick={() => {
                                        if ((row?.original?.indicatorsList == '-' ? 0 : (row?.original.noOfIndicators || 0)) != 0) {
                                            setIndicatorsForShow(row?.original?.indicatorsList.split("###"))
                                            setShowIndicators(true)
                                        }
                                    }}
                                >
                                    {(row?.original?.indicatorsList == '-' ? 0 : (row?.original.noOfIndicators || 0))}
                                </button>
                            </>
                            :
                            <></>}
                    </>
                    :
                    "No"}
            </div>),
        },
        {
            Header: 'Remarks',
            width: "25%",
            accessor: 'annexRemarks',
            Cell: ({ cell: { value } }) => {
                const words = value ? value?.split(' ') : [];
                const shortDescription = words?.slice(0, 8).join(' ');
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
            Header: 'Last Update On',
            width: "10%",
            accessor: 'updatedOn',
            Cell: ({ cell: { value } }) => (< div style={{ textAlign: 'left' }}>{changeDateFormatForUpdatedOn(value)} </div>),
        },
        {
            id: "View",
            width: "5%",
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
        },
        ...(
            isHistoryModal ? [] : [
                {
                    id: 'Edit',
                    width: "5%",
                    Header: () => (<div style={{ textAlign: "center" }}>Edit</div>),
                    accessor: (originalRow, index) =>
                        <div style={{ textAlign: "center" }}>

                            <EDIT_ICON size="20" className="text-success" onClick={() => {
                                onClickEditData(originalRow);
                            }}
                            />

                            {/* <DeleteConfirmationPopupWithIcon component={<><DELETE_ICON size="20" className="text-danger" /></>} confirm={() => {
                                onClickDeleteData(originalRow?.csTxnId)
                            }} /> */}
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
                                    onClickDeleteData(originalRow?.csTxnId)
                                }} />


                        </div>,
                    button: true,
                },
            ]
        )
        // {
        //     id: "View",
        //     width: "12%",
        //     Header: () => <div style={{ textAlign: "center" }}>Action</div>,
        //     accessor: (originalRow, index) => (
        //         <div style={{ textAlign: "center" }}>
        //             <Button size='sm' variant='primary' className='me-2'>
        //                 <VIEW_ICON
        //                     onClick={() => {
        //                         getUpdatedHistoryDetails(originalRow?.csTxnId, originalRow?.priorityItemDesc)
        //                         setUpdateHistoryModal(true);
        //                     }}
        //                 />
        //             </Button>
        //             <Button size='sm' variant='warning' className='me-2'>
        //                 <EDIT_ICON
        //                     onClick={() => {
        //                         onClickEditData(originalRow);
        //                     }}
        //                 />
        //             </Button>
        //             <Button size='sm' variant='danger'>
        //                 <DeleteConfirmationPopupWithIcon component={<>
        //                     <DELETE_ICON /></>}
        //                     confirm={() => {
        //                         onClickDeleteData(originalRow?.csTxnId)
        //                     }} />
        //             </Button>
        //         </div>
        //     ),
        //     button: true,
        // },

        // {
        //     id: "Edit",
        //     width: "5%",
        //     Header: () => <div style={
        //         { textAlign: "center" }}>Edit</div>,

        //     accessor: (originalRow, index) => (
        //         <div style={{ textAlign: "center" }
        //         }>
        //             <EDIT_ICON
        //                 size="20"
        //                 className="text-primary"
        //                 onClick={() => {
        //                     onClickEditData(originalRow);
        //                 }
        //                 }
        //             />

        //         </div>
        //     ), button: true,

        // },
        // {
        //     id: "Delete",
        //     width: "5%",
        //     Header: () => <div style={
        //         { textAlign: "center" }}>Delete</div>,

        //     accessor: (originalRow, index) => (
        //         <div style={{ textAlign: "center" }
        //         }>
        //             <DeleteConfirmationPopupWithIcon component={<>
        //                 <DELETE_ICON size="20" className="text-danger" /></>}
        //                 confirm={() => {
        //                     onClickDeleteData(originalRow?.csTxnId)
        //                 }} />

        //         </div>
        //     ), button: true,

        // },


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
        if (isHistoryModal) {
            masterService.getItemChangeHistory('1', historyDeptCode, fromDate, toDate).then(res => {
                setVisionDataALL(res?.data);
                sortDataLoaded('all', res?.data)
                console.log('getvisiondataall', res?.data);
            })
        } else {
            masterService.getVisionMasterDataAll(deptId).then((res) => {
                setVisionDataALL(res?.data);
                sortDataLoaded(dept, res?.data)
                console.log('getvisiondataall', res?.data);
            });
        }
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

    const sortData = (dept) => {
        console.log('xyz', dept);
        console.log('xyz', visionDataALL);
        console.log('xyz', visionDataALL?.filter(x => x.deptId == dept));

        if (dept == 'all' || dept == 0) {
            setFilteredData(visionDataALL)
        }
        else {
            setFilteredData(visionDataALL?.filter(x => x.deptId == dept))
        }
    }

    const sortDataLoaded = (dept, allData) => {
        if (dept == 'all' || dept == 0) {
            setFilteredData(allData)
        }
        else {
            setFilteredData(allData?.filter(x => x.deptId == dept))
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
        setEditInitialValues({
            ...editInitialValues,
            csTxnId: originalRow?.csTxnId,
            itemId: originalRow?.itemId,
            itemNo: originalRow?.itemNo,
            deptId: originalRow?.deptId,
            annexRemarks: originalRow?.annexRemarks,
            descStatus: originalRow?.descStatus,
            itemSlNo: originalRow?.itemSlNo,
            subItemId: originalRow?.subItemId,
            noOfIndicators: originalRow?.noOfIndicators,
            isEdit: true,
        });
        console.log("itemSlNoAlli---------------------", originalRow?.itemSlNo)
        setShowEditModal(true);
    };

    const onClickSaveData = (values) => {
        let formData = { ...values };
        values["itemSlNo"] = itemSlNoData
        console.log('save values', values)
        let totalField = 0;
        values.rows.forEach(row => {
            row['itemId'] = values?.itemId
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

    const onClickSaveNoOfIndicatorsData = (values) => {

        if (false
            // values?.noOfIndicators == "" || values?.rows[0]?.noOfFields?.length == 0
        ) {
            showNotification("warning", "Enter Indicator Data to Save")
        } else {
            const noOfFieldsArray = [];
            let data = parseInt(values?.noOfIndicators, 10);
            if (isNaN(data) || data <= 0) {
                data = 1;
            }
            for (let i = 0; i < data; i++) {
                const fieldName = `noOfFields${i + 1}`;
                if (values[fieldName]) {
                    noOfFieldsArray.push(values[fieldName]);
                }
            }
            const payload = {
                deptId: dept,
                itemSlNo: itemSlNoData,
                noOfIndicators: values?.noOfIndicators,
                rows: [{ noOfFields: noOfFieldsArray }]
            };
            payload.rows[0].noOfFields = values.rows[0].noOfFields


            let list = values.rows[0].noOfFields;
            let isValid = false;
            for (let index = 0; index < list.length; index++) {
                let element = list[index];
                console.log("element", element);
                if (element != "") {
                    isValid = true;
                }
                else {
                    isValid = false;
                }

            }
            // if (list.length != values?.noOfIndicators) {
            //     showNotification("error", "Please enter all indicators")
            //     isValid = false;
            // }
            console.log("list1", list.length);
            console.log("list", values?.noOfIndicators);

            if (isValid) {
                if (noOfIndicatorsData > 0) {
                    masterService.updateNoOfIndicatorsData(itemSlNoData, payload).then((res) => {
                        if (res?.data?.status === "success") {
                            showNotification("success", res?.data?.message);
                            setEnterNoOfFieldsModal(false);
                            setEditInitialValues({
                                ...editInitialValues,
                                noOfIndicators: values?.noOfIndicators,
                                descStatus: "true"
                            })
                        } else {
                            showNotification("warning", res?.data?.message);
                        }
                    });
                }
                else {
                    masterService.saveNoOfIndicatorsData(payload).then((res) => {
                        if (res?.data?.status === "success") {
                            showNotification("success", res?.data?.message);
                            setEnterNoOfFieldsModal(false);
                            setEditInitialValues({
                                ...editInitialValues,
                                noOfIndicators: values?.noOfIndicators,
                                descStatus: "true"
                            })
                        } else {
                            showNotification("warning", res?.data?.message);
                        }
                    });
                }
            }
            else {

                showNotification("error", "Please enter all indicators")

                setInitialValuesForEnterNoOfFields({ ...initialValuesForEnterNoOfFields, noOfIndicators: values?.noOfIndicators })

            }

        }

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
    const onStatusChange = (itemSlNo, deptId) => {
        masterService.getNoOfIndicatorsData(itemSlNo, deptId).then((res) => {
            const noOfIndicators = res?.data?.noOfIndicators || 0;
            setNoOfIndicatorsData(noOfIndicators);
            console.log(" state-----------------:", res?.data?.rows[0]?.noOfFields);
            console.log(" state-----------------:", res?.data?.rows[0]?.noOfFields);
            // setIndicatorsForShow(res?.data?.rows[0]?.noOfFields)
            setInitialValuesForEnterNoOfFields(res?.data)
        });


    };



    // useEffect(() => {
    //     console.log("State updated:", initialValuesForEnterNoOfFields);
    // }, [initialValuesForEnterNoOfFields.noOfIndicators]);



    // const renderInputFields = (values, errors, touched, handleChange, setFieldValue) => {
    //     console.log("values---------------------------", values);

    //     let data = parseInt(values.noOfIndicators, 10);
    //     if (isNaN(data) || data <= 0) {
    //         data = 1;
    //     }

    //     return Array.from({ length: data }, (_, index) => {
    //         const fieldName = `noOfFields${index + 1}`;

    //         return (
    //             <Col xs={12} sm={12} md={4} lg={4} xl={4} xxl={4} key={index}>
    //                 <label htmlFor={fieldName}>
    //                     {index + 1}.  Indicator Name: <span className="text-danger">*</span>
    //                 </label>
    //                 <Field
    //                     type="text"
    //                     name={`values.rows[0].noOfFields[${index}]`}
    //                     value={values.rows[0].noOfFields[index] || ""}
    //                     className="form-control"
    //                     onChange={(e) => {
    //                         // console.log("valuesA------------------", values.rows[0].noOfFields[index]);
    //                         let tempRows = values.rows[0]
    //                         tempRows.noOfFields[index] = e.target.value
    //                         // console.log("valuesB------------------", tempRows.noOfFields[index]);
    //                         setFieldValue(`values.rows`, tempRows)
    //                     }}
    //                 />
    //                 {touched[fieldName] && errors[fieldName] && (
    //                     <small className="text-danger form-text">{errors[fieldName]}</small>
    //                 )}
    //             </Col>
    //         );
    //     });
    // };

    // const renderInputFields = (values, errors, touched, handleChange, setFieldValue) => {
    //     console.log("values---------------------------", values);

    //     let data = parseInt(values.noOfIndicators, 10);
    //     if (isNaN(data) || data <= 0) {
    //         data = 1;
    //     }

    //     return Array.from({ length: data }, (_, index) => {
    //         const fieldName = `noOfFields${index + 1}`;

    //         return (
    //             <Col xs={12} sm={12} md={4} lg={4} xl={4} xxl={4} key={index}>
    //                 <label htmlFor={fieldName}>
    //                     {index + 1}.  Indicator Name: <span className="text-danger">*</span>
    //                 </label>
    //                 <div className="d-flex align-items-center">
    //                     <Field
    //                         type="text"
    //                         name={`values.rows[0].noOfFields[${index}]`}
    //                         value={values.rows[0].noOfFields[index] || ""}
    //                         className="form-control"
    //                         onChange={(e) => {
    //                             let tempRows = values.rows[0];
    //                             tempRows.noOfFields[index] = e.target.value;
    //                             setFieldValue(`values.rows`, tempRows);
    //                         }}
    //                     />
    //                     <button
    //                         type="button"
    //                         className="ml-2 text-danger"
    //                         onClick={() => {
    //                             // Delete the field at the given index
    //                             let tempRows = values.rows[0];
    //                             tempRows.noOfFields.splice(index, 1);
    //                             setFieldValue(`values.rows`, tempRows);

    //                             // Adjust the number of indicators by reducing by 1
    //                             let newNoOfIndicators = values.noOfIndicators - 1;
    //                             if (newNoOfIndicators < 0) newNoOfIndicators = 0;
    //                             setFieldValue("noOfIndicators", newNoOfIndicators);
    //                         }}
    //                     >
    //                         <DELETE_ICON />
    //                     </button>
    //                 </div>
    //                 {touched[`noOfFields${index + 1}`] && errors[`noOfFields${index + 1}`] && (
    //                     <small className="text-danger form-text">{errors[`noOfFields${index + 1}`]}</small>
    //                 )}
    //             </Col>
    //         );
    //     });
    // };
    const renderInputFields = (values, errors, touched, handleChange, setFieldValue) => {
        let data = parseInt(values.noOfIndicators, 10);
        if (isNaN(data) || data <= 0) {
            data = 0;
        }

        return Array.from({ length: data }, (_, index) => {
            const fieldName = `noOfFields${index + 1}`;

            return (
                <Col xs={12} sm={12} md={8} lg={8} xl={8} xxl={8} key={index}>
                    <label htmlFor={fieldName}>
                        {index + 1}.  Indicator Name: <span className="text-danger">*</span>
                    </label>
                    <div className="d-flex align-items-center">
                        <Field
                            type="text"
                            name={`values.rows[0].noOfFields[${index}]`}
                            value={values.rows[0].noOfFields[index] || ""}
                            className="form-control"
                            onChange={(e) => {
                                let tempRows = values.rows[0];
                                tempRows.noOfFields[index] = e.target.value;
                                setFieldValue(`values.rows`, tempRows);
                            }}
                        />
                        &nbsp;&nbsp;
                        <button
                            type="button"
                            className="ml-2 text-danger"
                            size="sm"
                            onClick={() => {
                                // Delete the field at the given index
                                let tempRows = values.rows[0];
                                tempRows.noOfFields.splice(index, 1);
                                setFieldValue(`values.rows`, tempRows);

                                // Adjust the number of indicators by reducing by 1
                                let newNoOfIndicators = values.noOfIndicators - 1;
                                if (newNoOfIndicators < 0) newNoOfIndicators = 0;
                                setFieldValue("noOfIndicators", newNoOfIndicators);
                            }}
                        >
                            <DELETE_ICON />
                        </button>
                    </div>
                    {touched[`noOfFields${index + 1}`] && errors[`noOfFields${index + 1}`] && (
                        <small className="text-danger form-text">{errors[`noOfFields${index + 1}`]}</small>
                    )}
                </Col>
            );
        });
    };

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
            {
                isHistoryModal ? <>

                </> : <>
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
                        <label class="fw-bold" htmlFor="filter2"> Department :</label>
                        <select
                            className="form-control"
                            name='filter2'
                            onChange={e => {
                                setDept(e.target.value);
                                // getVisionDataMst(e.target.value)
                                getValidationCheckDeptIdItemIds(e.target.value)
                                getItemNameDropDown(e.target.value)
                                getVisionMasterData(e.target.value); getItemSlNoDesc(e.target.value)
                                sortData(e.target.value)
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
                            {
                                isHistoryModal ? <>

                                </> : <>
                                    <Button
                                        variant='success'
                                        disabled={((dept == 'all' || dept == 0) && (departments.length > 1))}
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
                                </>
                            }

                        </Col>
                    }
                </Row>

                {filteredData?.length > 0 ?
                    <Row className="mt-2">
                        <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                            <REGTable
                                columns={columns}
                                data={filteredData}
                                hiddenColumns={hiddenColumns}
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
                    <Modal.Header>
                        <Modal.Title>{initialValues?.isEdit === true ? "Edit Questions " : "Add Questions "} </Modal.Title>
                    </Modal.Header>
                    <Modal.Body>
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
                                    <form noValidate onSubmit={handleSubmit} >
                                        <div>
                                            <Row className="mb-3">
                                                <Col xs={12} sm={12} md={4} lg={4} xl={4} xxl={4}>
                                                    <label className="fw-bold" htmlFor="filter2"> Department : </label>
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
                                                    <label htmlFor="itemId">Type of Item : <span className="text-danger">*</span></label>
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
                                                                        <th rowSpan={1}>No. Of Indicators</th>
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
                                                                                        {item.itemDesc}
                                                                                    </td>

                                                                                    <td>
                                                                                        <Field name={`rows.${index}.descStatus`}>
                                                                                            {({ field, form }) => (
                                                                                                <div style={{ display: "flex", alignItems: "center" }}>
                                                                                                    <Form.Select
                                                                                                        {...field}
                                                                                                        value={values?.rows[index]?.descStatus}
                                                                                                        onChange={(e) => {
                                                                                                            const selectedValue = e.target.value;
                                                                                                            setFieldValue(`rows.${index}.descStatus`, selectedValue);

                                                                                                        }}
                                                                                                        style={{ flexGrow: 1 }} // This makes the select field take available space
                                                                                                    >
                                                                                                        <option value="">--Select--</option>
                                                                                                        <option value="true">Yes</option>
                                                                                                        <option value="false">No</option>
                                                                                                    </Form.Select>

                                                                                                    {values?.rows?.[index]?.descStatus === "true" && (item?.itemSlNo == "5" || item?.itemSlNo == "6") && (
                                                                                                        <ADD_ICON
                                                                                                            size="25px"
                                                                                                            onClick={() => {
                                                                                                                setItemSlNoData(item?.itemSlNo);
                                                                                                                onStatusChange(item?.itemSlNo, values?.deptId);
                                                                                                                setDept(values?.deptId);
                                                                                                                setEnterNoOfFieldsModal(true);
                                                                                                            }}
                                                                                                            style={{ cursor: "pointer", marginLeft: "10px" }}  // Add space between the icon and select field
                                                                                                        />
                                                                                                    )}
                                                                                                </div>
                                                                                            )}
                                                                                        </Field>
                                                                                        <small className="text-danger form-text">
                                                                                            <ErrorMessage name={`rows.${index}.descStatus`} />
                                                                                        </small>
                                                                                    </td>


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
                                            <Col xs={12} sm={12} md={3} lg={12}
                                                xl={12} xxl={12} className="d-flex justify-content-end">
                                                <Button type="submit">
                                                    {values?.isEdit ? "Update " : "Save "} </Button> &nbsp; &nbsp; &nbsp;
                                                <Button type="button" variant="warning" onClick={() => {
                                                    setshowModal(false);
                                                    //  getVisionDataMst(dept)
                                                    // getValidationCheckDeptIdItemIds(deptId)
                                                    // getItemNameDropDown(deptId)
                                                    // getVisionMasterData(deptId)
                                                    // getItemSlNoDesc(deptId)
                                                }}>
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
                        <Modal.Title> Enter the Status </Modal.Title>
                    </Modal.Header>
                    <Modal.Body>
                        <Container
                            className='outer-page-content-container-big-large-withoutstyle'>
                            <Formik
                                initialValues={editInitialValues} enableReinitialize={true}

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
                                                <label htmlFor="deptId">Department :<span className="text-danger">*</span></label>
                                                <Field name="deptId">
                                                    {({ field, form }) => (
                                                        <Form.Select
                                                            {...field}
                                                            onChange={(e) => {
                                                                handleChange(e)
                                                            }}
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
                                                <label htmlFor="itemId">Type of Item :<span className="text-danger">*</span></label>
                                                <Field name="itemId">
                                                    {({ field, form }) => (
                                                        <Form.Select
                                                            {...field}
                                                            onChange={(e) => {
                                                                setFieldValue("itemId",
                                                                    e.target.value)
                                                            }}
                                                            value={values.itemId}
                                                            disabled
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
                                                <label htmlFor="itemSlNo">Item Description :<span className="text-danger">*</span></label>
                                                <Field name="itemSlNo">
                                                    {({ field, form }) => (
                                                        <Form.Select
                                                            {...field}
                                                            onChange={(e) => {
                                                                handleChange(e)
                                                            }}
                                                            disabled
                                                        >
                                                            <option value=""></option>
                                                            {itemSlNoDesc?.filter(x => x.itemId == values.itemId).map((option, i) => (
                                                                <option key={i} value={option?.itemSlNo}>{option?.itemNo} - {option?.itemDesc} </option>
                                                            ))}
                                                        </Form.Select>
                                                    )}
                                                </Field>
                                                {touched.itemSlNo && errors.itemSlNo && <small className="text-danger form-text">{errors.itemSlNo}</small>}
                                            </Col>
                                        </Row>

                                        <Row className='mb-3'>
                                            <Col xs={12} sm={12} md={4} lg={4} xl={4} xxl={4}>
                                                <label className="fw-bold" htmlFor='descStatus'>
                                                    Description Status :<span className="text-danger">*</span>
                                                </label>

                                                <div className="d-flex">
                                                    <Col xs={10} sm={10} md={10} lg={10} xl={10} xxl={10}>
                                                        <Field name="descStatus">
                                                            {({ field, form }) => (
                                                                <Form.Select
                                                                    {...field}
                                                                    onChange={(e) => {
                                                                        setFieldValue("descStatus", e.target.value)
                                                                    }}
                                                                // disabled
                                                                >
                                                                    <option value="">--Select--</option>
                                                                    <option value="true">Yes</option>
                                                                    <option value="false">No</option>
                                                                </Form.Select>
                                                            )}
                                                        </Field>
                                                    </Col>

                                                    {/* Add the icon next to the select input */}
                                                    {String(values?.itemId) === "1B" &&
                                                        (String(values?.itemSlNo) === "5" || String(values?.itemSlNo) === "6") &&
                                                        (values?.descStatus == true || values?.descStatus == "true") && (
                                                            <Col xs={2} sm={2} md={2} lg={2} xl={2} xxl={2} className="d-flex align-items-center">
                                                                <ADD_ICON
                                                                    size="25px"
                                                                    onClick={() => {
                                                                        setItemSlNoData(values?.itemSlNo)
                                                                        onStatusChange(values?.itemSlNo, values?.deptId)
                                                                        setDept(values?.deptId)
                                                                        setEnterNoOfFieldsModal(true);
                                                                    }}
                                                                    style={{ cursor: "pointer" }}
                                                                />
                                                            </Col>
                                                        )}
                                                </div>

                                                {touched.descStatus && errors.descStatus && (
                                                    <small className="text-danger form-text">{errors.descStatus}</small>
                                                )}
                                            </Col>

                                        </Row>


                                        <Row className='mb-3'>
                                            <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                                                <label class="fw-bold" htmlFor="annexRemarks">
                                                    Remarks :{remaininCharacters(DETAILS_OF_WORK_LENGTH, values?.annexRemarks)}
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

                                        <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12} className="d-flex justify-content-end">
                                            {
                                                ((values?.itemSlNo == 5 || values?.itemSlNo == 6) ? (values?.descStatus == "true") ? (values?.noOfIndicators) : true : true)
                                                    ? <>
                                                        <Button type="submit" className='me-2'> {values?.isEdit ? "Update " : "Save "}</Button>
                                                    </> : <>
                                                    </>
                                            }
                                            <Button type="button" variant="danger" onClick={() => {
                                                setShowEditModal(false);
                                                getVisionDataMst(values?.deptId)
                                                getValidationCheckDeptIdItemIds(values?.deptId)
                                                getItemNameDropDown(values?.deptId)
                                                getVisionMasterData(values?.deptId)
                                                getItemSlNoDesc(values?.deptId)
                                            }} > Cancel</Button>


                                        </Col>
                                    </form>
                                )}
                            </Formik>
                        </Container>
                    </Modal.Body>


                </Modal>

                {/* <Modal
                    size="lg"
                    aria-labelledby="contained-modal-title-vcenter"
                    centered
                    show={enterNoOfFieldsModal}
                    onHide={() => setEnterNoOfFieldsModal(false)}
                >
                    <Modal.Header>
                        <Modal.Title>Enter Indicator Details</Modal.Title>
                    </Modal.Header>

                    <Modal.Body>
                        <Container className="outer-page-content-container-big-large-withoutstyle">

                            <Formik
                                initialValues={initialValuesForEnterNoOfFields} // Correct initial values
                                enableReinitialize={true}
                                validationSchema={validSchemaForNoOfFields}
                                onSubmit={(values, { resetForm }) => {
                                    onClickSaveNoOfIndicatorsData(values);
                                    resetForm();
                                }}
                            >
                                {({
                                    errors,
                                    handleSubmit,
                                    touched,
                                    values,
                                    handleChange,
                                    setFieldValue,
                                    setValues,
                                }) => (
                                    <form noValidate onSubmit={handleSubmit}>
                                        <>
                                            <Col xs={12} sm={12} md={4} lg={4} xl={4} xxl={4}>
                                                <label htmlFor="noOfIndicators">
                                                    No Of Indicators :<span className="text-danger">*</span>
                                                </label>
                                                <Field
                                                    type="text"
                                                    name="noOfIndicators"
                                                    value={values?.noOfIndicators}
                                                    className="form-control"

                                                    onChange={(e) => {
                                                        if (isValidNumber(e.target.value)) {
                                                            console.log("values---Alli", values?.rows);
                                                            // setInitialValuesForEnterNoOfFields({ ...initialValuesForEnterNoOfFields, rows: [{ noOfFields: [] }] })
                                                            handleChange(e);
                                                        
                                                        }
                                                        // let list = []
                                                        // let indicators = e.target.value
                                                        // for (let index = 0; index < indicators; index++) {
                                                        //     const x = values.rows[0].noOfFields[index];
                                                        //     if (index > e.target.value)
                                                        //         list.push("")
                                                        //     else
                                                        //         list.push(x)
                                                        // }
                                                        // console.log("xyz", list);
                                                        // setFieldValue(`values.rows`, [list])

                                                    }}

                                                    // onClick={(e) => {
                                                    //     if (isValidNumber(e.target.value)) {
                                                    //         setInitialValuesForEnterNoOfFields({ ...initialValuesForEnterNoOfFields, rows: [{ noOfFields: [] }] })
                                                    //         handleChange(e);
                                                        
                                                    //     }
                                                    // }}
                                                />
                                                {touched.noOfIndicators && errors.noOfIndicators && (
                                                    <small className="text-danger form-text">
                                                        {errors.noOfIndicators}
                                                    </small>
                                                )}
                                            </Col>
                                        </>
                                        {
                                            values?.noOfIndicators != "" &&
                                            <div className='mt-3'>
                                                {renderInputFields(values, errors, touched, handleChange, setFieldValue)}
                                            </div>
                                        }

                                        <Col xs={12} sm={12} md={3} lg={12} xl={12} xxl={12} className="d-flex justify-content-end">
                                            <Button type="submit">
                                                {noOfIndicatorsData > 0 ? 'Update' : 'Save '}
                                            </Button>
                                            &nbsp; &nbsp; &nbsp;
                                            <Button
                                                type="button"
                                                variant="warning"
                                                onClick={() => {
                                                    setEnterNoOfFieldsModal(false);
                                                }}
                                            >
                                                Cancel
                                            </Button>
                                            &nbsp; &nbsp; &nbsp;

                                        </Col>
                                    </form>
                                )}
                            </Formik>
                        </Container>
                    </Modal.Body>
                </Modal> */}

                <Modal
                    size="lg"
                    aria-labelledby="contained-modal-title-vcenter"
                    centered
                    show={enterNoOfFieldsModal}
                    onHide={() => setEnterNoOfFieldsModal(false)}
                >
                    <Modal.Header>
                        <Modal.Title>Enter Indicator Details</Modal.Title>
                    </Modal.Header>

                    <Modal.Body>
                        <Container className="outer-page-content-container-big-large-withoutstyle">
                            <Formik
                                initialValues={initialValuesForEnterNoOfFields} // Correct initial values
                                enableReinitialize={true}
                                validationSchema={validSchemaForNoOfFields}
                                onSubmit={(values, { resetForm }) => {
                                    onClickSaveNoOfIndicatorsData(values);
                                    resetForm();
                                }}
                            >
                                {({
                                    errors,
                                    handleSubmit,
                                    touched,
                                    values,
                                    handleChange,
                                    setFieldValue,
                                    setValues,
                                }) => (
                                    <form noValidate onSubmit={handleSubmit}>
                                        <Col xs={12} sm={12} md={4} lg={4} xl={4} xxl={4}>
                                            <label htmlFor="noOfIndicators">
                                                No Of Indicators :<span className="text-danger">*</span>
                                            </label>
                                            <div className="d-flex align-items-center">
                                                <Field
                                                    type="text"
                                                    name="noOfIndicators"
                                                    value={values?.noOfIndicators}
                                                    className="form-control"
                                                    onChange={(e) => {
                                                        if (isValidNumber(e.target.value)) {
                                                            handleChange(e);
                                                        }
                                                    }}
                                                    disabled={true}
                                                />
                                                <button
                                                    type="button"
                                                    className="ml-2 btn btn-success"
                                                    onClick={() => {
                                                        // Add a new field when "+" button is clicked
                                                        let tempRows = values.rows[0];
                                                        tempRows.noOfFields.push(""); // Add an empty string for new field
                                                        setFieldValue(`values.rows`, tempRows);

                                                        // Increase the number of indicators
                                                        let newNoOfIndicators = values.noOfIndicators + 1;
                                                        setFieldValue("noOfIndicators", newNoOfIndicators);
                                                    }}
                                                >
                                                    <ADD_ICON />
                                                </button>
                                            </div>
                                            {touched.noOfIndicators && errors.noOfIndicators && (
                                                <small className="text-danger form-text">
                                                    {errors.noOfIndicators}
                                                </small>
                                            )}
                                        </Col>

                                        {/* Render input fields dynamically based on noOfIndicators */}
                                        {values?.noOfIndicators !== "" && (
                                            <div className="mt-3">
                                                {renderInputFields(values, errors, touched, handleChange, setFieldValue)}
                                            </div>
                                        )}

                                        <Col xs={12} sm={12} md={3} lg={12} xl={12} xxl={12} className="d-flex justify-content-end">
                                            <Button type="submit">
                                                {noOfIndicatorsData > 0 ? 'Update' : 'Save '}
                                            </Button>
                                            &nbsp; &nbsp; &nbsp;
                                            <Button
                                                type="button"
                                                variant="warning"
                                                onClick={() => {
                                                    setEnterNoOfFieldsModal(false);
                                                }}
                                            >
                                                Cancel
                                            </Button>
                                            &nbsp; &nbsp; &nbsp;
                                        </Col>
                                    </form>
                                )}
                            </Formik>
                        </Container>
                    </Modal.Body>
                </Modal>

                <Modal
                    size="lg"
                    aria-labelledby="contained-modal-title-vcenter"
                    centered
                    show={showIndicators}
                // onHide={() => setShowIndicators(false)}
                >
                    <Modal.Header>
                        <Col xs={12} sm={12} md={11} lg={11} xl={11} xxl={11}>
                            <Modal.Title>Indicators</Modal.Title>
                        </Col>
                        <Col xs={12} sm={12} md={1} lg={1} xl={1} xxl={1} className='text-end'>
                            <Button
                                variant="danger"
                                onClick={() => {
                                    setShowIndicators(false);
                                }}
                            > Close
                            </Button>
                        </Col>
                    </Modal.Header>

                    <Modal.Body>
                        <Container className="outer-page-content-container-big-large-withoutstyle">
                            <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                                <div className='daitable'>
                                    <Table className='table table-bordered table-hover' size='xl' >
                                        <thead>
                                            <tr>
                                                <th style={{ textAlign: 'center', width: '5%' }}>S.No.</th>
                                                <th style={{ textAlign: 'center', width: '55%' }}>Indicator</th>
                                                <th style={{ textAlign: 'center', width: '40%' }}>Updated On</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {
                                                indicatorsForShow.map((x, id) => <>
                                                    <tr>
                                                        <td style={{ textAlign: 'center' }}>{id + 1}</td>
                                                        <td style={{ textAlign: 'left' }}>{x.split("##@##")[0] || "-"}</td>
                                                        <td style={{ textAlign: 'left' }}>{changeDateFormatForUpdatedOn(x.split("##@##")[1]) || "-"}</td>
                                                    </tr>
                                                </>)
                                            }
                                        </tbody>
                                    </Table>
                                </div>
                            </Col>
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
                                variant="danger"
                                onClick={() => {
                                    setUpdateHistoryModal(false);
                                }}
                            > Close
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