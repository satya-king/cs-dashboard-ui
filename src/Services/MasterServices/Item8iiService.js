import React, { useEffect, useState } from "react";
import { Button, Col, Container, Row, Table, Modal } from "react-bootstrap";
import FormHeader from "../../Components/Header/FormHeader";
import masterService from "../CommonServices/masterService";
import { EDIT_ICON, remaininCharacters, roundAmount, showNotification } from "../CommonServices/commonFunctions";
import { Field, FieldArray, Formik } from 'formik';
import * as Yup from 'yup';
import StickyRowTopStrip from "../../Components/utils/StickyRowTopStrip";
import { FiFilter } from "react-icons/fi";


const Item8iiService = ({ isModal, isHistoryModal }) => {

    const [previousDate, setPreviousDate] = useState('30-11-2023');
    const [currentDate, setCurrentDate] = useState('30-11-2024');
    const [previousUiDate, setPreviousUiDate] = useState('30-11-2023');
    const [currentUiDate, setCurrentUiDate] = useState('30-11-2024');
    const [showModal, setShowModal] = useState(false)

    const [reviewData, setReviewData] = useState([]);
    const [data, setData] = useState([]);
    const [headers, setHeaders] = useState({});
    const [itemName, setItemName] = useState('8(ii).a');
    const deptCode = localStorage.getItem("deptCode")

    const [isEdit, setIsEdit] = useState(false);
    const [showModalBC, setShowModalBC] = useState(false)

    const [departmentsFilter, setDepartmentsFilter] = useState([])
    const [categoryFilter, setCategoryFilter] = useState([])

    const [currentDeptFilter, setCurrentDeptFilter] = useState('all')
    const [currentCatFilter, setCurrentCatFilter] = useState('all')

    const headerBCNameMap = {
        1: "Tax Deductions Previous Year Previous month",
        2: "Tax Deductions Current Year Previous month",
        3: "Tax Deductions Previous Year Current month",

        4: "Tax Deductions Current Year Current Month",
        5: "Previous Year Tax Deductions",
        6: "Current Year Tax Deductions",
    }

    const [headerInit, setHeaderInit] = useState({
        header1: "",
        header2: "",
        header3: "",

        header4: "",
        header5: "",
        header6: "",
    })

    const [initialValues, setInitialValues] = useState({
        csTxnId: '',
        previousYearAchievementInCr: 0.0,
        currentYearTargetInCr: 0.0,
        previousYearAchievementTillDateInCr: 0.0,
        currentYearAchievementTillDateInCr: 0.0,
        percentageOfAnnualTarget: 0.0

    })

    const [initialValuesBC, setInitialValuesBC] = useState({
        csTxnId: '',
        prevMonthPrevYearAmount: 0.0,
        prevMonthCurrYearAmount: 0.0,
        durrMonthPrevYearAmount: 0.0,
        currMonthCurrYearAmount: 0.0,
        prevYearAmount: 0.0,
        currYearAmount: 0.0,
    })

    const [initialValuesBC_Bulk, setInitialValuesBC_Bulk] = useState({
        type: []
    })
    useEffect(() => {
        masterService.getReviewOfFinancialPositionWithFps().then(res => {
            setReviewData(res?.data);
        })
        getData(itemName, 'all', 'all');
        getHeadersForEightIIBC();
        getItem8iiALabels();
    }, [])

    const getData = (itemNameVar, dept, cat) => {
        if (itemNameVar === "8(ii).a") {
            masterService.getReviewOfFinancialPositionWithFpsDetails_A(localStorage.getItem("deptCode")).then(res => {
                console.log('xyz', res.data);
                if (dept == 'all') {
                    setData(res?.data);
                    setDepartmentsFilter([...new Set(res?.data?.map(item => item?.deptName))])
                } else {
                    const filteredData = res?.data?.filter(item => item?.deptName == dept)
                    setData(filteredData);
                }
            })
        } else {
            masterService.getDataForEightIIBC(itemNameVar).then(res => {
                if (cat == 'all') {
                    setData(res?.data);
                    setCategoryFilter([...new Set(res?.data?.map(item => item?.categoryName))])
                    setInitialValuesBC_Bulk({
                        type: res.data,
                    })
                } else {
                    const filteredData = res?.data?.filter(item => item?.categoryName == cat)
                    setData(filteredData);
                    setInitialValuesBC_Bulk({
                        type: filteredData,
                    })
                }
            })
        }
    };

    const getHeadersForEightIIBC = () => {
        masterService.getHeadersForEightIIBC().then(res => {
            setHeaders(res.data[0])
            setHeaderInit(res.data[0])
        })
    };

    const MyTextBoxBulk = (values, key, id, setFieldValue) => {
        return (
            <Field
                type="number"
                value={values?.type[id][key]}
                name={`type[${id}].${key}`}
                className="form-control"
                onChange={(e) => {
                    setFieldValue(e.target.name, e.target.value);
                }}
            />
        );
    }

    const getItem8iiALabels = () => {
        masterService.getItem8iiALabels().then(res => {
            setCurrentDate(res?.data?.current)
            setPreviousDate(res?.data?.previous)
            setCurrentUiDate(res?.data?.current)
            setPreviousUiDate(res?.data?.previous)
        })
    }

    const saveItem8iiALabels = () => {
        masterService.saveItem8iiALabels(currentDate, previousDate).then(res => {
            getItem8iiALabels();
        })
    };

    const onClickEditData = (originalRow) => {
        setInitialValues({
            ...initialValues,
            review: "",
            csTxnId: originalRow?.csTxnId,
            previousYearAchievementInCr: originalRow?.previousYearAchievementInCr,
            currentYearTargetInCr: originalRow?.currentYearTargetInCr,
            previousYearAchievementTillDateInCr: originalRow?.previousYearAchievementTillDateInCr,
            currentYearAchievementTillDateInCr: originalRow?.currentYearAchievementTillDateInCr,
            percentageOfAnnualTarget: originalRow?.percentageOfAnnualTarget,
        });
        setShowModal(true)
    }

    const onClickEditDataBC = (originalRow) => {
        setInitialValuesBC({
            ...originalRow,
        });
        setShowModalBC(true)
    }


    const onClickUpdateData = (values) => {
        let csTxnId = initialValues?.csTxnId;
        let formData = new FormData();
        formData.append('previousYearAchievementInCr', parseFloat(values?.previousYearAchievementInCr))
        formData.append(`currentYearTargetInCr`, parseFloat(values?.currentYearTargetInCr))
        formData.append(`previousYearAchievementTillDateInCr`, parseFloat(values?.previousYearAchievementTillDateInCr))
        formData.append(`currentYearAchievementTillDateInCr`, parseFloat(values?.currentYearAchievementTillDateInCr))
        formData.append(`percentageOfAnnualTarget`, parseFloat(values?.percentageOfAnnualTarget))
        masterService.updateReviewOfFinancialPositionWithFpsDetailsFor_A(csTxnId, formData).then(res => {
            if (res?.data?.status === "success") {
                showNotification("success", res?.data?.message);
                getData(itemName, 'all', 'all');
                setShowModal(false)
            } else {
                showNotification("warning", res?.data?.message);
            }
        })
    }

    const onClickUpdateDataBC = (formData,) => {
        masterService.saveDataForEightIIBC(formData, itemName).then(res => {
            if (res?.data?.status === "success") {
                showNotification("success", res?.data?.message);
                setShowModalBC(false)
                setIsEdit(false)
                getData(itemName, 'all', 'all');
            } else {
                showNotification("error", res?.data?.message);
            }
        })
    }

    const onClickSave = (values) => {
        // const formData = values?.type?.map(x => {
        //     return {
        //         ...x,
        //         prevYearAmount: parseFloat(x?.prevMonthPrevYearAmount) + parseFloat(x?.prevMonthCurrYearAmount),
        //         currYearAmount: parseFloat(x?.currMonthPrevYearAmount) + parseFloat(x?.currMonthCurrYearAmount)
        //     }
        // })
        // console.log('xyz', formData);
        onClickUpdateDataBC(values?.type)
    };

    const saveHeadersBC = (headerInitVar) => {
        masterService.saveHeadersBC(headerInitVar).then(res => {
            getHeadersForEightIIBC();
        })
    };

    return (
        <>
            {
                isModal ? <>
                </> : <>
                    <FormHeader />
                    <Container fluid className='outer-page-content-container-big-large-withoutstyle'>
                        <Row className='mb-4'>
                            <Col xs={12} sm={12} md={12} lg={12} xl={12}
                                xxl={12} className="page-titlespacing mb-0 ">
                                <div className="inner-herbpage-service-title-menu m-0">
                                    <h1>8(ii) Review of Financial Position along with FPS - Details</h1>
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

                <Row className='my-3'>
                    <Col xs={12} sm={12} md={4} lg={4} xl={4}
                        xxl={4}>
                        <label htmlFor="itemName" className="fw-bold">Review of Financial Position along with FPS: <span className="text-danger">*</span>
                        </label>
                        <select
                            className={"form-control"}
                            value={itemName}
                            disabled={deptCode != 0}
                            onChange={(e) => {
                                const { name, value } = e.target
                                setItemName(value)
                                getData(value, 'all', 'all');
                                setIsEdit(false)
                            }}
                        >
                            <option value="">Select</option>
                            {reviewData?.map((option, i) => (
                                <option key={i} value={option?.itemId}>{option?.itemName}</option>
                            ))}
                        </select>
                    </Col>
                </Row>
                {itemName === "8(ii).a" ?
                    <>
                        <Row className='mt-3'  >
                            <div className='d-flex justify-content-end'>
                                <Col xs={8} sm={8} md={8} lg={8} xl={8} xxl={8}>
                                    {
                                        ((!isModal) && (deptCode == 0)) ? <>
                                            <div className='d-flex justify-content-between align-items-center'>
                                                <Col xs={5} sm={5} md={5} lg={5} xl={5} xxl={5}>
                                                    <label class='fw-bold' htmlFor='currentDate'>
                                                        Current Date:  <span className='text-danger'>*</span>{remaininCharacters(15, currentDate)}
                                                    </label>
                                                    <input
                                                        type='text'
                                                        name='currentDate'
                                                        value={currentDate}
                                                        maxLength={15}
                                                        className='form-control'
                                                        onChange={(e) => {
                                                            setCurrentDate(e.target.value);
                                                        }}
                                                    />
                                                </Col>
                                                &nbsp;&nbsp;
                                                <Col xs={5} sm={5} md={5} lg={5} xl={5} xxl={5}>
                                                    <label class='fw-bold' htmlFor='previousDate'>
                                                        Previous Date:<span className='text-danger'>*</span>{remaininCharacters(15, previousDate)}
                                                    </label>
                                                    <input
                                                        type='text'
                                                        name='previousDate'
                                                        value={previousDate}
                                                        maxLength={15}
                                                        className='form-control'
                                                        onChange={(e) => {
                                                            setPreviousDate(e.target.value);
                                                        }}
                                                    />
                                                </Col>
                                                <Col xs={2} sm={2} md={2} lg={2} xl={2} xxl={2} className='d-flex justify-content-center align-items-center'>
                                                    <Button size='md' variant="outline-success" onClick={() => {
                                                        saveItem8iiALabels()
                                                    }}>Save</Button>
                                                </Col>
                                            </div>
                                        </> : <></>
                                    }
                                </Col>
                                <Col xs={12} sm={12} md={4} lg={4} xl={4}
                                    xxl={4}  >
                                    <label htmlFor="deptName" className="fw-bold"><FiFilter size={14} />&nbsp;Department: </label>
                                    <select className={"form-control"}
                                        value={currentDeptFilter}
                                        onChange={(e) => {
                                            const { name, value } = e.target
                                            setCurrentDeptFilter(value)
                                            getData(itemName, value, 'all')
                                        }}
                                    >
                                        <option value="all">ALL</option>
                                        {departmentsFilter?.map((option, i) => (
                                            <option key={i} value={option}>{option}</option>
                                        ))}
                                    </select>
                                </Col>
                            </div>
                        </Row>

                        <Row className='mt-3'>
                            <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12} className="d-flex justify-content-end">
                                <span className="text-danger fw-bold">*[Amount in Cr]</span>
                            </Col>
                            <TableForA
                                review={itemName}
                                data={data}
                                currentUiDate={currentUiDate}
                                previousUiDate={previousUiDate}
                                onChangeData={getData}
                                onClickEditData={onClickEditData}
                                isModal={isModal}
                            />
                        </Row>
                    </> : <>
                        <Row className='mt-3'  >
                            {
                                ((!isModal) && (deptCode == 0)) ? <>
                                    <div className='d-flex justify-content-between align-items-center'>
                                        <Col xs={11} sm={11} md={11} lg={11} xl={11} xxl={11} className='d-flex justify-content-between align-items-center'>
                                            {
                                                [1, 2, 3, 4, 5, 6].map(x => <>
                                                    <div className="mx-2">
                                                        <label class='fw-bold' htmlFor={`header${x}`}>
                                                            {headerBCNameMap[x] || "Label"}:  <span className='text-danger'>*</span>
                                                            {/* {remaininCharacters(15, headerInit[`header${x}`])} */}
                                                        </label>
                                                        <input
                                                            type='text'
                                                            name={`header${x}`}
                                                            value={headerInit[`header${x}`]}
                                                            maxLength={50}
                                                            className='form-control'
                                                            onChange={(e) => {
                                                                setHeaderInit({
                                                                    ...headerInit,
                                                                    [`header${x}`]: e.target.value
                                                                });
                                                            }}
                                                        />
                                                    </div>
                                                </>)
                                            }
                                        </Col>
                                        <Col xs={1} sm={1} md={1} lg={1} xl={1} xxl={1} className='d-flex justify-content-center align-items-center'>
                                            <Button size='md' variant="outline-success" onClick={() => {
                                                console.log('xyz', headerInit);
                                                saveHeadersBC(headerInit)
                                            }}>Save</Button>
                                        </Col>
                                    </div>
                                </> : <></>
                            }
                            <Row className='mt-3' >
                                <div className='d-flex justify-content-end'>
                                    <Col xs={12} sm={12} md={4} lg={4} xl={4}
                                        xxl={4}  >
                                        <label htmlFor="categoryName" className="fw-bold"><FiFilter size={14} />&nbsp;Category: </label>
                                        <select className={"form-control"}
                                            value={currentCatFilter}
                                            onChange={(e) => {
                                                const { name, value } = e.target
                                                setCurrentCatFilter(value)
                                                getData(itemName, 'all', value)
                                            }}
                                        >
                                            <option value="all">ALL</option>
                                            {categoryFilter?.map((option, i) => (
                                                <option key={i} value={option}>{option}</option>
                                            ))}
                                        </select>
                                    </Col>
                                </div>
                            </Row>
                        </Row>
                        <Row className='mt-3'>
                            <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12} className="d-flex justify-content-end">
                                <span className="text-danger fw-bold">*[Amount in Cr]</span>
                            </Col>
                            <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                                <Row>
                                    <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                                        <Formik
                                            initialValues={initialValuesBC_Bulk}
                                            enableReinitialize={true}
                                            validationSchema={Yup.object().shape({})}
                                            onSubmit={(values, { resetForm }) => { }}
                                        >
                                            {({ errors,
                                                handleSubmit, touched, values, setFieldValue,
                                                handleChange, setValues }) => (

                                                <form noValidate
                                                    onSubmit={handleSubmit} >
                                                    <div className="daitable">
                                                        <Table className='table table-bordered table-hover' size='xl' >
                                                            <thead>
                                                                <tr>
                                                                    {/* <th style={{ textAlign: 'center', width: '5%' }}>Sl. No.</th> */}

                                                                    <th style={{ textAlign: 'center', width: '5%' }}>S.No.</th>
                                                                    <th style={{ textAlign: 'center', width: '41%' }}>Category Name</th>


                                                                    <th style={{ textAlign: 'center', width: '7%' }}>{headers?.header1}</th>
                                                                    <th style={{ textAlign: 'center', width: '7%' }}>{headers?.header2}</th>

                                                                    <th style={{ textAlign: 'center', width: '7%' }}>{headers?.header3}</th>
                                                                    <th style={{ textAlign: 'center', width: '7%' }}>{headers?.header4}</th>

                                                                    <th style={{ textAlign: 'center', width: '7%' }}>{headers?.header5}</th>
                                                                    <th style={{ textAlign: 'center', width: '7%' }}>{headers?.header6}</th>
                                                                    {
                                                                        isModal ? <></> : <>
                                                                            {
                                                                                isEdit ? <></> : <>
                                                                                    <th style={{ textAlign: 'center', width: '4%' }}>Edit</th>
                                                                                </>
                                                                            }
                                                                        </>
                                                                    }
                                                                </tr>
                                                            </thead>
                                                            <tbody>
                                                                {
                                                                    isEdit ? <>
                                                                        <FieldArray name="data">
                                                                            {({ push, remove }) => <>
                                                                                {
                                                                                    values?.type?.map((y, id) => <>
                                                                                        <tr>

                                                                                            <td className={y?.canEdit ? "" : "fw-bold"} style={{ textAlign: 'left' }}>{y?.sno}</td>
                                                                                            <td className={y?.canEdit ? "" : "fw-bold"} style={{ textAlign: 'left' }}>{y?.categoryName}</td>

                                                                                            <td style={{ textAlign: 'right' }}>{y?.canEdit ? MyTextBoxBulk(values, 'prevMonthPrevYearAmount', id, setFieldValue) : ""}</td>
                                                                                            <td style={{ textAlign: 'right' }}>{y?.canEdit ? MyTextBoxBulk(values, 'prevMonthCurrYearAmount', id, setFieldValue) : ""}</td>

                                                                                            <td style={{ textAlign: 'right' }}>{y?.canEdit ? MyTextBoxBulk(values, 'currMonthPrevYearAmount', id, setFieldValue) : ""}</td>
                                                                                            <td style={{ textAlign: 'right' }}>{y?.canEdit ? MyTextBoxBulk(values, 'currMonthCurrYearAmount', id, setFieldValue) : ""}</td>

                                                                                            <td style={{ textAlign: 'right' }}>{y?.canEdit ? MyTextBoxBulk(values, 'prevYearAmount', id, setFieldValue) : ""}</td>
                                                                                            <td style={{ textAlign: 'right' }}>{y?.canEdit ? MyTextBoxBulk(values, 'currYearAmount', id, setFieldValue) : ""}</td>

                                                                                        </tr>
                                                                                    </>)}
                                                                            </>}
                                                                        </FieldArray>

                                                                    </> : <>
                                                                        {
                                                                            data.map(y => <>
                                                                                <tr>
                                                                                    {
                                                                                        y?.sno == "0" ? <>
                                                                                            <td className={y?.canEdit ? "" : "fw-bold"} style={{ textAlign: 'center' }} colSpan={2}>{y?.categoryName}</td>
                                                                                        </> : <>
                                                                                            <td className={y?.canEdit ? "" : "fw-bold"} style={{ textAlign: 'left' }}>{y?.sno}</td>
                                                                                            <td className={y?.canEdit ? "" : "fw-bold"} style={{ textAlign: 'left' }}>{y?.categoryName}</td>
                                                                                        </>
                                                                                    }

                                                                                    <td className={y?.canEdit ? "" : "fw-bold"} style={{ textAlign: 'right' }}>{parseFloat(y?.prevMonthPrevYearAmount).toFixed(2)}</td>
                                                                                    <td className={y?.canEdit ? "" : "fw-bold"} style={{ textAlign: 'right' }}>{parseFloat(y?.prevMonthCurrYearAmount).toFixed(2)}</td>

                                                                                    <td className={y?.canEdit ? "" : "fw-bold"} style={{ textAlign: 'right' }}>{parseFloat(y?.currMonthPrevYearAmount).toFixed(2)}</td>
                                                                                    <td className={y?.canEdit ? "" : "fw-bold"} style={{ textAlign: 'right' }}>{parseFloat(y?.currMonthCurrYearAmount).toFixed(2)}</td>

                                                                                    <td className={y?.canEdit ? "" : "fw-bold"} style={{ textAlign: 'right' }}>{parseFloat(y?.prevYearAmount).toFixed(2)}</td>
                                                                                    <td className={y?.canEdit ? "" : "fw-bold"} style={{ textAlign: 'right' }}>{parseFloat(y?.currYearAmount).toFixed(2)}</td>

                                                                                    {
                                                                                        isModal ? <></> : <>
                                                                                            {
                                                                                                isEdit ? <></> : <>
                                                                                                    <td style={{ textAlign: 'center' }}>
                                                                                                        {
                                                                                                            y?.canEdit && <EDIT_ICON
                                                                                                                size="20"
                                                                                                                className="text-primary"
                                                                                                                onClick={() => {
                                                                                                                    onClickEditDataBC(y);
                                                                                                                }}
                                                                                                            />
                                                                                                        }
                                                                                                    </td>
                                                                                                </>
                                                                                            }
                                                                                        </>
                                                                                    }
                                                                                </tr>
                                                                            </>)
                                                                        }
                                                                    </>
                                                                }
                                                                {
                                                                    isModal ? <></> : <>
                                                                        <tr>
                                                                            <td colSpan={isEdit ? 8 : 9}>
                                                                                <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12} className='d-flex justify-content-end align-items-center'>
                                                                                    {
                                                                                        isEdit ? <>
                                                                                            <Button variant="primary"
                                                                                                // type="submit"
                                                                                                onClick={() => onClickSave(values)}
                                                                                            >Save</Button>
                                                                                            &nbsp;&nbsp;&nbsp;
                                                                                            <Button variant="warning"
                                                                                                onClick={() => { setIsEdit(!isEdit) }}
                                                                                            >Cancel</Button>
                                                                                        </> : <>
                                                                                            <Button variant="danger"
                                                                                                onClick={() => { setIsEdit(!isEdit) }}
                                                                                            >Bulk Update</Button>
                                                                                        </>
                                                                                    }
                                                                                </Col>
                                                                            </td>
                                                                        </tr>
                                                                    </>
                                                                }
                                                            </tbody>
                                                        </Table>
                                                    </div>
                                                </form>)}
                                        </Formik>
                                    </Col>
                                </Row>
                            </Col>
                        </Row>
                    </>
                }

                <Modal size="xl"
                    aria-labelledby="contained-modal-title-vcenter"
                    centered
                    show={showModal}>
                    <Modal.Header className='d-flex justify-content-between'>
                        <Modal.Title className="fw-6">Edit </Modal.Title>
                        <div>
                            <Button variant="danger" onClick={() => { setShowModal(false); }} >
                                Close
                            </Button>
                        </div>
                    </Modal.Header>
                    <Modal.Body>
                        <Container className='outer-page-content-container-big-large-withoutstyle'>
                            <Formik
                                initialValues={initialValues}
                                enableReinitialize={true}
                                validationSchema={Yup.object().shape({

                                })}
                                onSubmit={(values, { resetForm }) => {
                                    onClickUpdateData(values)
                                }}
                            >
                                {({
                                    errors,
                                    values,
                                    setFieldValue,
                                    handleSubmit,
                                    touched,
                                    handleChange,
                                    setValues,
                                }) => (
                                    <form noValidate onSubmit={handleSubmit} className="p-3">
                                        <Row className="mb-3">
                                            <Col xs={12} sm={12}
                                                md={4} lg={4} xl={4} xxl={4}>
                                                <label className='fw-bold' htmlFor="previousYearAchievementInCr">
                                                    Previous Year Achievement(Rs.Cr):<span className="text-danger">*</span>
                                                </label>
                                                <Field
                                                    type="number"
                                                    name="previousYearAchievementInCr"
                                                    value={values?.previousYearAchievementInCr}
                                                    className="form-control"


                                                    onChange={(e) => {

                                                        handleChange(e)

                                                    }}
                                                />
                                                {touched.previousYearAchievementInCr && errors.previousYearAchievementInCr && (
                                                    <small className="text-danger form-text">
                                                        {errors.previousYearAchievementInCr}
                                                    </small>
                                                )}

                                            </Col>
                                            <Col xs={12} sm={12} md={3} lg={3} xl={3} xxl={3}>
                                                <label className='fw-bold' htmlFor="currentYearTargetInCr">
                                                    Current Year Target(Rs.Cr):<span className="text-danger">*</span>
                                                </label>
                                                <Field
                                                    type="number"
                                                    name="currentYearTargetInCr"
                                                    value={values?.currentYearTargetInCr}
                                                    className="form-control"
                                                    onChange={(e) => {
                                                        handleChange(e)
                                                    }}
                                                />
                                                {touched.currentYearTargetInCr && errors.currentYearTargetInCr && (
                                                    <small className="text-danger form-text">
                                                        {errors.currentYearTargetInCr}
                                                    </small>
                                                )}

                                            </Col>
                                            <Col xs={12} sm={12} md={5} lg={5} xl={5} xxl={5}>
                                                <label className='fw-bold' htmlFor="previousYearAchievementTillDateInCr">
                                                    Previous Year Achievement till {previousUiDate}(Rs.Cr):<span className="text-danger">*</span>
                                                </label>
                                                <Field
                                                    type="number"
                                                    name="previousYearAchievementTillDateInCr"
                                                    value={values?.previousYearAchievementTillDateInCr}
                                                    className="form-control"
                                                    onChange={(e) => {
                                                        handleChange(e)
                                                    }}
                                                />
                                                {touched.previousYearAchievementTillDateInCr && errors.previousYearAchievementTillDateInCr && (
                                                    <small className="text-danger form-text">
                                                        {errors.previousYearAchievementTillDateInCr}
                                                    </small>
                                                )}

                                            </Col>
                                        </Row>

                                        <Row className="mb-3">
                                            <Col xs={12} sm={12} md={5} lg={5} xl={5} xxl={5}>
                                                <label className='fw-bold' htmlFor="currentYearAchievementTillDateInCr">
                                                    Current Year Achievement till {currentUiDate}(Rs. In Cr ):<span className="text-danger">*</span>
                                                </label>
                                                <Field
                                                    type="number"
                                                    name="currentYearAchievementTillDateInCr"
                                                    value={values?.currentYearAchievementTillDateInCr}
                                                    className="form-control"
                                                    onChange={(e) => {
                                                        handleChange(e)
                                                    }}
                                                />
                                                {touched.currentYearAchievementTillDateInCr && errors.currentYearAchievementTillDateInCr && (
                                                    <small className="text-danger form-text">
                                                        {errors.currentYearAchievementTillDateInCr}
                                                    </small>
                                                )}

                                            </Col>
                                        </Row>

                                        <Row>
                                            <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12} className="d-flex justify-content-end">
                                                <Button type="submit" variant="success" className="me-2"> Update </Button>
                                                <Button type="button" variant="danger" onClick={() => { setShowModal(false) }}>  Cancel </Button>
                                            </Col>
                                        </Row>

                                    </form>
                                )}
                            </Formik>

                        </Container>
                    </Modal.Body>
                </Modal>

                <Modal size="xl"
                    aria-labelledby="contained-modal-title-vcenter"
                    centered
                    show={showModalBC}>
                    <Modal.Header className='d-flex justify-content-between'>
                        <Modal.Title className="fw-6">Edit </Modal.Title>
                        <div>
                            <Button variant="danger" onClick={() => { setShowModal(false); }} >
                                Close
                            </Button>
                        </div>
                    </Modal.Header>
                    <Modal.Body>
                        <Container className='outer-page-content-container-big-large-withoutstyle'>
                            <Formik
                                initialValues={initialValuesBC}
                                enableReinitialize={true}
                                validationSchema={Yup.object().shape({

                                })}
                                onSubmit={(values, { resetForm }) => {
                                    // const formData = [values].map(x => {
                                    //     return {
                                    //         ...x,
                                    //         prevYearAmount: x?.prevMonthPrevYearAmount + x?.prevMonthCurrYearAmount,
                                    //         currYearAmount: x?.currMonthPrevYearAmount + x?.currMonthCurrYearAmount
                                    //     }
                                    // })
                                    onClickUpdateDataBC([values])
                                }}
                            >
                                {({
                                    errors,
                                    values,
                                    setFieldValue,
                                    handleSubmit,
                                    touched,
                                    handleChange,
                                    setValues,
                                }) => (
                                    <form noValidate onSubmit={handleSubmit} className="p-3">
                                        <Row className="mb-3">
                                            <Col xs={12} sm={12}
                                                md={4} lg={4} xl={4} xxl={4}>
                                                <label className='fw-bold' htmlFor="prevMonthPrevYearAmount">
                                                    {headers?.header1}:<span className="text-danger">*</span>
                                                </label>
                                                <Field
                                                    type="number"
                                                    name="prevMonthPrevYearAmount"
                                                    value={values?.prevMonthPrevYearAmount}
                                                    className="form-control"


                                                    onChange={(e) => {

                                                        handleChange(e)

                                                    }}
                                                />
                                                {touched.prevMonthPrevYearAmount && errors.prevMonthPrevYearAmount && (
                                                    <small className="text-danger form-text">
                                                        {errors.prevMonthPrevYearAmount}
                                                    </small>
                                                )}

                                            </Col>
                                            <Col xs={12} sm={12}
                                                md={4} lg={4} xl={4} xxl={4}>
                                                <label className='fw-bold' htmlFor="prevMonthCurrYearAmount">
                                                    {headers?.header2}:<span className="text-danger">*</span>
                                                </label>
                                                <Field
                                                    type="number"
                                                    name="prevMonthCurrYearAmount"
                                                    value={values?.prevMonthCurrYearAmount}
                                                    className="form-control"


                                                    onChange={(e) => {

                                                        handleChange(e)

                                                    }}
                                                />
                                                {touched.prevMonthCurrYearAmount && errors.prevMonthCurrYearAmount && (
                                                    <small className="text-danger form-text">
                                                        {errors.prevMonthCurrYearAmount}
                                                    </small>
                                                )}

                                            </Col>
                                            <Col xs={12} sm={12}
                                                md={4} lg={4} xl={4} xxl={4}>
                                                <label className='fw-bold' htmlFor="currMonthPrevYearAmount">
                                                    {headers?.header3}:<span className="text-danger">*</span>
                                                </label>
                                                <Field
                                                    type="number"
                                                    name="currMonthPrevYearAmount"
                                                    value={values?.currMonthPrevYearAmount}
                                                    className="form-control"


                                                    onChange={(e) => {

                                                        handleChange(e)

                                                    }}
                                                />
                                                {touched.currMonthPrevYearAmount && errors.currMonthPrevYearAmount && (
                                                    <small className="text-danger form-text">
                                                        {errors.currMonthPrevYearAmount}
                                                    </small>
                                                )}

                                            </Col>
                                            <Col xs={12} sm={12}
                                                md={4} lg={4} xl={4} xxl={4}>
                                                <label className='fw-bold' htmlFor="currMonthCurrYearAmount">
                                                    {headers?.header4}:<span className="text-danger">*</span>
                                                </label>
                                                <Field
                                                    type="number"
                                                    name="currMonthCurrYearAmount"
                                                    value={values?.currMonthCurrYearAmount}
                                                    className="form-control"


                                                    onChange={(e) => {

                                                        handleChange(e)

                                                    }}
                                                />
                                                {touched.currMonthCurrYearAmount && errors.currMonthCurrYearAmount && (
                                                    <small className="text-danger form-text">
                                                        {errors.currMonthCurrYearAmount}
                                                    </small>
                                                )}

                                            </Col>
                                            <Col xs={12} sm={12}
                                                md={4} lg={4} xl={4} xxl={4}>
                                                <label className='fw-bold' htmlFor="prevYearAmount">
                                                    {headers?.header4}:<span className="text-danger">*</span>
                                                </label>
                                                <Field
                                                    type="number"
                                                    name="prevYearAmount"
                                                    value={values?.prevYearAmount}
                                                    className="form-control"
                                                    onChange={(e) => {

                                                        handleChange(e)

                                                    }}
                                                />
                                                {touched.prevYearAmount && errors.prevYearAmount && (
                                                    <small className="text-danger form-text">
                                                        {errors.prevYearAmount}
                                                    </small>
                                                )}

                                            </Col>
                                            <Col xs={12} sm={12}
                                                md={4} lg={4} xl={4} xxl={4}>
                                                <label className='fw-bold' htmlFor="currYearAmount">
                                                    {headers?.header4}:<span className="text-danger">*</span>
                                                </label>
                                                <Field
                                                    type="number"
                                                    name="currYearAmount"
                                                    value={values?.currYearAmount}
                                                    className="form-control"
                                                    onChange={(e) => {

                                                        handleChange(e)

                                                    }}
                                                />
                                                {touched.currYearAmount && errors.currYearAmount && (
                                                    <small className="text-danger form-text">
                                                        {errors.currYearAmount}
                                                    </small>
                                                )}

                                            </Col>
                                        </Row>

                                        <Row>
                                            <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12} className="d-flex justify-content-end">
                                                <Button type="submit" variant="success" className="me-2"> Update </Button>
                                                <Button type="button" variant="danger" onClick={() => { setShowModalBC(false) }}>  Cancel </Button>
                                            </Col>
                                        </Row>

                                    </form>
                                )}
                            </Formik>

                        </Container>
                    </Modal.Body>
                </Modal>

            </Container >
        </>
    )

}
export default Item8iiService;

const TableForA = ({ review, data, previousUiDate, currentUiDate, onChangeData, onClickEditData, isModal }) => {

    const [initialValues, setInitialValues] = useState({
        typeA: data,
    })

    const [isEdit, setIsEdit] = useState(false);

    useEffect(() => {
        console.log('xyz', data);
        setInitialValues({
            typeA: data,
        })
    }, [data])

    const onClickSave = (values) => {
        const formData = {
            review,
            ...values
        }
        masterService.updateReviewOfFinancialPositionWithFpsDetailsFor_A_Bulk(formData).then(res => {
            setIsEdit(false)
            onChangeData(review, 'all', 'all')
        })
    };

    return (<>
        <Formik initialValues={initialValues}
            enableReinitialize={true}
            validationSchema={Yup.object().shape({

            })}

            onSubmit={(values, { resetForm }) => {
                // onClickSave(values)
            }}
        >
            {({ errors, handleSubmit, touched, values, setFieldValue, handleChange, setValues }) => (

                <form noValidate onSubmit={handleSubmit} >
                    <div className="daitable">
                        <Table className='table table-bordered table-hover' size='xl' >
                            <thead>
                                <tr>
                                    <th style={{ textAlign: 'center', width: '2%' }}>S.No</th>
                                    <th style={{ textAlign: 'center', width: '5%' }}>Department/HOD</th>
                                    <th style={{ textAlign: 'center', width: '6%' }}>Source of Revenue</th>
                                    <th style={{ textAlign: 'center', width: '3%' }}>Previous Year Achievement </th>
                                    <th style={{ textAlign: 'center', width: '3%' }}>Current Year Target </th>
                                    <th style={{ textAlign: 'center', width: '3%' }}>Previous Year Achievement till {previousUiDate} </th>
                                    <th style={{ textAlign: 'center', width: '3%' }}>Current Year Achievement till {currentUiDate}(Rs. In Cr )</th>
                                    <th style={{ textAlign: 'center', width: '3%' }}>% of Annual Target </th>
                                    {
                                        isModal ? <></> : <>
                                            {isEdit ? <></> : <>
                                                <th style={{ textAlign: 'center', width: '1%' }}>Edit</th>
                                            </>}
                                        </>
                                    }
                                </tr>
                            </thead>
                            <tbody>
                                <FieldArray name="data">
                                    {({ push, remove }) => <>
                                        {
                                            values?.typeA?.map((x, id) => <>
                                                <tr>
                                                    <td style={{ textAlign: 'center' }}>{id + 1}</td>
                                                    <td style={{ textAlign: 'left' }}>{x?.deptName}</td>
                                                    <td style={{ textAlign: 'left' }}>{x?.sourceOfRevenueName}</td>
                                                    {
                                                        isEdit ? <>
                                                            <td style={{ textAlign: 'left' }}>
                                                                <Field
                                                                    type="number"
                                                                    value={values?.typeA[id].previousYearAchievementInCr}
                                                                    name={`typeA[${id}].previousYearAchievementInCr`}
                                                                    className="form-control"
                                                                    onChange={(e) => {
                                                                        setFieldValue(e.target.name, e.target.value);
                                                                    }}
                                                                />
                                                            </td>


                                                            <td style={{ textAlign: 'left' }}>
                                                                <Field
                                                                    type="number"
                                                                    value={values?.typeA[id].currentYearTargetInCr}
                                                                    name={`typeA[${id}].currentYearTargetInCr`}
                                                                    className="form-control"
                                                                    onChange={(e) => {
                                                                        setFieldValue(e.target.name, e.target.value);
                                                                    }}
                                                                />
                                                            </td>
                                                            <td style={{ textAlign: 'left' }}>
                                                                <Field
                                                                    type="number"
                                                                    value={values?.typeA[id].previousYearAchievementTillDateInCr}
                                                                    name={`typeA[${id}].previousYearAchievementTillDateInCr`}
                                                                    className="form-control"
                                                                    onChange={(e) => {
                                                                        setFieldValue(e.target.name, e.target.value);
                                                                    }}
                                                                />
                                                            </td>
                                                            <td style={{ textAlign: 'left' }}>
                                                                <Field
                                                                    type="number"
                                                                    value={values?.typeA[id].currentYearAchievementTillDateInCr}
                                                                    name={`typeA[${id}].currentYearAchievementTillDateInCr`}
                                                                    className="form-control"
                                                                    onChange={(e) => {
                                                                        setFieldValue(e.target.name, e.target.value);
                                                                    }}
                                                                />
                                                            </td>
                                                            <td style={{ textAlign: 'left' }}>{roundAmount((values?.typeA[id]?.currentYearAchievementTillDateInCr / values?.typeA[id]?.currentYearTargetInCr) * 100)}</td>
                                                        </> : <>
                                                            <td style={{ textAlign: 'right' }}>{roundAmount(x?.previousYearAchievementInCr)}</td>

                                                            <td style={{ textAlign: 'right' }}>{roundAmount(x?.currentYearTargetInCr)}</td>
                                                            <td style={{ textAlign: 'right' }}>{roundAmount(x?.previousYearAchievementTillDateInCr)}</td>
                                                            <td style={{ textAlign: 'right' }}>{roundAmount(x?.currentYearAchievementTillDateInCr)}</td>
                                                            <td style={{ textAlign: 'right' }}>{roundAmount(x?.percentageOfAnnualTarget)}</td>
                                                            {
                                                                isModal ? <></> : <>
                                                                    <td style={{ textAlign: 'center' }}>
                                                                        <EDIT_ICON
                                                                            size="20"
                                                                            className="text-primary"
                                                                            onClick={() => {
                                                                                onClickEditData(x);
                                                                            }}
                                                                        />
                                                                    </td>
                                                                </>
                                                            }
                                                        </>
                                                    }

                                                </tr>
                                            </>)
                                        }
                                    </>}
                                </FieldArray>
                                {
                                    isModal ? <></> : <>
                                        <tr>
                                            <td colSpan={isEdit ? 8 : 9}>
                                                <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12} className='d-flex justify-content-end align-items-center'>
                                                    {
                                                        isEdit ? <>
                                                            <Button variant="primary"
                                                                //  type="submit"
                                                                onClick={() => onClickSave(values)}
                                                            >Save</Button>
                                                            &nbsp;&nbsp;&nbsp;
                                                            <Button variant="warning"
                                                                onClick={() => { setIsEdit(!isEdit) }}
                                                            >Cancel</Button>
                                                        </> : <>
                                                            <Button variant="danger"
                                                                onClick={() => { setIsEdit(!isEdit) }}
                                                            >Bulk Update</Button>
                                                        </>
                                                    }
                                                </Col>
                                            </td>
                                        </tr>
                                    </>
                                }
                            </tbody>
                        </Table>
                    </div>
                </form>
            )}
        </Formik >
    </>)
}
