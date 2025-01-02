import React, { useEffect } from "react";
import { Col, Container, Row, Form, Button, Modal, Table } from "react-bootstrap";
import FormHeader from "../../Components/Header/FormHeader";
import StickyRowTopStrip from "../../Components/utils/StickyRowTopStrip";
import { Field, FieldArray, Formik } from 'formik';
import * as Yup from 'yup';
import { useState } from "react";
import masterService from "../CommonServices/masterService";
import REGTable from "../Tables/RegularTable";
import { dateFormatWithoutTime, DELETE_ICON, DeleteConfirmationPopupWithIcon, EDIT_ICON, remaininCharacters, roundAmount, showNotification } from "../CommonServices/commonFunctions";
import { MdClose } from "react-icons/md";
import { FiFilter } from "react-icons/fi";

const Item8iiServiceBulk = ({ isModal, isHistoryModal }) => {
    const [reviewData, setReviewData] = useState([])
    const [detailsData, setDetailsData] = useState([])
    const [categoryList, setCategoryList] = useState([])
    const [categoryList2, setCategoryList2] = useState([])
    const [category, setCategory] = useState(null)
    const [category2, setCategory2] = useState(null)
    const [review, setReview] = useState('8(ii).a')
    const [categoryId, setCategoryId] = useState('')
    const [department, setDepartment] = useState(null)
    const [showModal, setShowModal] = useState(false)
    const [showModalB, setShowModalB] = useState(false)
    const [showModalC, setShowModalC] = useState(false)
    const [showModalCii, setShowModalCii] = useState(false)
    const [detailsDataForB, setDetailsDataForB] = useState([])
    const [detailsDataForC, setDetailsDataForC] = useState([])
    const [detailsDataForCii, setDetailsDataForCii] = useState([])
    const [departments, setDepartments] = useState([])
    const [previousDate, setPreviousDate] = useState('30-11-2023');
    const [currentDate, setCurrentDate] = useState('30-11-2024');
    const [previousUiDate, setPreviousUiDate] = useState('30-11-2023');
    const [currentUiDate, setCurrentUiDate] = useState('30-11-2024');
    const [initialValues, setInitialValues] = useState({
        csTxnId: '',
        previousYearAchievementInCr: 0.0,
        currentYearTargetInCr: 0.0,
        previousYearAchievementTillDateInCr: 0.0,
        currentYearAchievementTillDateInCr: 0.0,
        percentageOfAnnualTarget: 0.0

    })
    const deptCode = localStorage.getItem("deptCode")

    const [initialValuesB, setInitialValuesB] = useState({
        csTxnId: '',
        uptoPrevYearMonthTaxDeduction: 0.0,
        uptoCurrYearMonthTaxDeduction: 0.0,
        prevYearTaxDeduction: 0.0,
        currYearTaxDeduction: 0.0,
        currYearTargetTaxDeduction: 0.0

    })

    const [initialValuesCii, setInitialValuesCii] = useState({
        csTxnId: 0,
        monthId: 0,
        monthName: '',
        yearId: 0,
        amount: 0.0,
    })

    const columns = [
        {
            Header: "S.No",
            width: "3%",
            accessor: (originalRow, index) => (index + 1),
            Cell: ({ cell: { value } }) => (< div style={{ textAlign: "left" }}>{value}</div>)
        },
        {
            Header: "Department/HOD",
            width: "16%",
            accessor: "deptName"
        },
        {
            Header: "Source of Revenue",
            width: "16%",
            accessor: "sourceOfRevenueName"
        },
        {
            Header: "Previous Year Achievement ",
            width: "12%",
            accessor: (originalRow, index) => <div style={{ textAlign: "right" }}>{originalRow?.previousYearAchievementInCr}</div>,


        },
        {
            Header: "Current Year Target ",
            width: "8%",
            accessor: (originalRow, index) => <div style={{ textAlign: "right" }}>{roundAmount(originalRow?.currentYearTargetInCr)}</div>,


        },
        {
            Header: `Previous Year Achievement till ${previousUiDate} `,
            width: "12%",
            accessor: (originalRow, index) => <div style={{ textAlign: "right" }}>{roundAmount(originalRow?.previousYearAchievementTillDateInCr)}</div>,


        },
        {
            Header: `Current Year Achievement till ${currentUiDate}(Rs. In Cr )`,
            width: "10%",
            accessor: (originalRow, index) => <div style={{ textAlign: "right" }}>{roundAmount(originalRow?.currentYearAchievementTillDateInCr)}</div>,

        },
        {
            Header: "% of Annual Target ",
            width: "8%",
            accessor: (originalRow, index) => <div style={{ textAlign: "right" }}>{roundAmount(originalRow?.percentageOfAnnualTarget)}</div>,

        },
        ...((!(isModal)) ? [{
            id: "Edit",
            width: "6%",
            Header: () => <div style={{ textAlign: "center" }}>Edit</div>,
            accessor: (originalRow, index) => (<div style={{ textAlign: "center" }}>
                <Button size="sm" variant="success" className="me-2" onClick={() => {
                    onClickEditData(originalRow);
                }}>
                    <EDIT_ICON

                    />
                </Button>
            </div>
            ),
            button: true,
        }] : []),

    ]
    const columnsB = [
        {
            Header: "S.No",
            width: "3%",
            accessor: (originalRow, index) => (index + 1),
            Cell: ({ cell: { value } }) => (< div style={{ textAlign: "left" }}>{value}</div>)
        },
        {
            Header: "Category",
            width: "18%",
            accessor: "categoryName"
        },
        {
            Header: "Upto Previous Year Month Tax Deduction",
            width: "8%",
            accessor: (originalRow, index) => <div style={{ textAlign: "right" }}>{originalRow?.uptoPrevYearMonthTaxDeduction}</div>,

        },
        {
            Header: "Upto Current Year Month Tax Deduction ",
            width: "8%",
            accessor: (originalRow, index) => <div style={{ textAlign: "right" }}>{originalRow?.uptoCurrYearMonthTaxDeduction}</div>,


        },
        {
            Header: "Prev Year Tax Deduction ",
            width: "8%",
            accessor: (originalRow, index) => <div style={{ textAlign: "right" }}>{originalRow?.prevYearTaxDeduction}</div>,


        },
        {
            Header: "Current Year Tax Deduction  ",
            width: "8%",
            accessor: (originalRow, index) => <div style={{ textAlign: "right" }}>{originalRow?.currYearTaxDeduction}</div>,


        },
        {
            Header: "Curr Year Target Tax Deduction ",
            width: "10%",
            accessor: (originalRow, index) => <div style={{ textAlign: "right" }}>{originalRow?.currYearTargetTaxDeduction}</div>,


        },
        ...((!(isModal)) ? [{
            id: "Edit",
            width: "6%",
            Header: () => <div style={{ textAlign: "center" }}>Edit</div>,
            accessor: (originalRow, index) => (<div style={{ textAlign: "center" }}>
                <Button size="sm" variant="success" className="me-2" onClick={() => {
                    onClickEditDataB(originalRow);
                }}>
                    <EDIT_ICON

                    />
                </Button>
            </div>
            ),
            button: true,
        }] : []),
    ]

    const columnsC = [
        {
            Header: "S.No",
            width: "6%",
            accessor: (originalRow, index) => (index + 1),
            Cell: ({ cell: { value } }) => (< div style={{ textAlign: "left" }}>{value}</div>)
        },
        {
            Header: "Category ",
            width: "22%",
            accessor: (originalRow, index) => <div style={{ textAlign: "left" }}>{originalRow?.categoryName}</div>,

        },
        {
            Header: "June 2023",
            width: "13%",
            accessor: (originalRow, index) => <div style={{ textAlign: "right" }}>{originalRow?.june2023}</div>,

        },
        {
            Header: "June 2024 ",
            width: "13%",
            accessor: (originalRow, index) => <div style={{ textAlign: "right" }}>{originalRow?.june2024}</div>,


        },
        {
            Header: "July 2023 ",
            width: "12%",
            accessor: (originalRow, index) => <div style={{ textAlign: "right" }}>{originalRow?.july2023}</div>,


        },
        {
            Header: "July 2024 ",
            width: "12%",
            accessor: (originalRow, index) => <div style={{ textAlign: "right" }}>{originalRow?.july2024}</div>,


        },
        {
            Header: "Aug 2023",
            width: "12%",
            accessor: (originalRow, index) => <div style={{ textAlign: "right" }}>{originalRow?.aug2023}</div>,

        },
        {
            Header: "Aug 2024 ",
            width: "12%",
            accessor: (originalRow, index) => <div style={{ textAlign: "right" }}>{originalRow?.aug2024}</div>,

        },
        {
            Header: "Sept 2023 ",
            width: "12%",
            accessor: (originalRow, index) => <div style={{ textAlign: "right" }}>{originalRow?.sept2023}</div>,


        },
        {
            Header: "Sept 2024",
            width: "12%",
            accessor: (originalRow, index) => <div style={{ textAlign: "right" }}>{originalRow?.sept2024}</div>,

        },
        {
            Header: "Oct 2023 ",
            width: "12%",
            accessor: (originalRow, index) => <div style={{ textAlign: "right" }}>{originalRow?.oct2023}</div>,

        },
        {
            Header: "Oct 2024 ",
            width: "12%",
            accessor: (originalRow, index) => <div style={{ textAlign: "right" }}>{originalRow?.oct2024}</div>,


        },
        {
            Header: "Total 2023-24",
            width: "13%",
            accessor: (originalRow, index) => <div style={{ textAlign: "right" }}>{originalRow?.total202324}</div>,

        },
        {
            Header: "Total 2024-25 ",
            width: "13%",
            accessor: (originalRow, index) => <div style={{ textAlign: "right" }}>{originalRow?.total202425}</div>,
        },
        ...((!(isModal)) ? [{
            id: "Edit",
            width: "8%",
            Header: () => <div style={{ textAlign: "center" }}>Edit</div>,
            accessor: (originalRow, index) => (<div style={{ textAlign: "center" }}>
                <Button size="sm" variant="success" className="me-2" onClick={() => {
                    onClickChangeDataC(originalRow?.categoryId);
                }}>
                    <EDIT_ICON

                    />
                </Button>
            </div>
            ),
            button: true,
        }] : []),
    ]





    useEffect(() => {
        masterService.getReviewOfFinancialPositionWithFps().then(res => {
            setReviewData(res?.data);
        })
        getItem8iiALabels();
        onChangeData("8(ii).a", null)
    }, [])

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

    const onChangeData = (review, filterValue) => {
        if (review === "8(ii).a") {
            masterService.getReviewOfFinancialPositionWithFpsDetails_A().then(res => {
                if (filterValue === null) {
                    if (deptCode == 0) {
                        setDetailsData(res?.data);
                    } else {
                        setDetailsData(res?.data.filter(x => x?.departmentId == deptCode));
                    }
                }
                else {
                    let filteredData = res?.data?.filter(item => item?.deptName === filterValue)
                    console.log("filteredData", filteredData)
                    setDetailsData(filteredData);
                }
                let departments = []
                if (deptCode == 0) {
                    departments = [... new Set(res?.data?.map(item => item?.deptName))];
                } else {
                    departments = [... new Set(res?.data?.filter(x => x?.departmentId == deptCode).map(item => item?.deptName))];
                }

                setDepartments(departments)
            })
        }
        else if (review === "8(ii).b") {
            masterService.getReviewOfFinancialPositionWithFpsDetails_B().then(res => {
                if (filterValue === null) {
                    setDetailsDataForB(res?.data);
                }
                else {
                    let categories = res?.data.filter(item => item?.categoryName === filterValue)
                    setDetailsDataForB(categories)
                }
                let categoriesArray = []
                res?.data.map(item => {
                    if (!categoriesArray.includes(item?.categoryName)) {
                        categoriesArray.push(item?.categoryName)
                    }
                })
                console.log("setCategoryList", categoriesArray)
                setCategoryList(categoriesArray)





            })
        }
        else {

            masterService.getReviewOfFinancialPositionWithFpsDetailsFor_C().then(res => {
                if (filterValue === null) {
                    setDetailsDataForC(res?.data);
                }
                else {
                    let categoryFilterData = res?.data?.filter(item => item?.categoryName === filterValue)
                    setDetailsDataForC(categoryFilterData)
                }
                let categoryList = [... new Set(res?.data.map(item => item?.categoryName))]
                setCategoryList2(categoryList)

            })
        }


    }

    const onClickChangeDataC = (originalRow) => {
        console.log('xyz', originalRow);
        setCategoryId(originalRow);
        masterService.getReviewOfFinancialPositionWithFpsDetailsFor_C_ii(originalRow).then(res => {
            setDetailsDataForCii(res?.data);
        })
        setShowModalC(true)
    }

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


    const onClickEditDataB = (originalRow) => {
        setInitialValuesB({
            ...initialValuesB,
            csTxnId: originalRow?.csTxnId,
            uptoPrevYearMonthTaxDeduction: originalRow?.uptoPrevYearMonthTaxDeduction,
            uptoCurrYearMonthTaxDeduction: originalRow?.uptoCurrYearMonthTaxDeduction,
            prevYearTaxDeduction: originalRow?.prevYearTaxDeduction,
            currYearTaxDeduction: originalRow?.currYearTaxDeduction,
            currYearTargetTaxDeduction: originalRow?.currYearTargetTaxDeduction,
        });
        setShowModalB(true)
    }

    const onClickEditDataC = (originalRow) => {
        setInitialValuesCii({
            ...initialValuesCii,
            csTxnId: originalRow?.csTxnId,
            monthId: originalRow?.monthId,
            monthName: originalRow?.monthName,
            yearId: originalRow?.yearId,
            amount: originalRow?.amount,

        });
        setShowModalCii(true)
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
                onChangeData(review, department);
                setShowModal(false)
            } else {
                showNotification("warning", res?.data?.message);
            }
        })
    }

    const onClickUpdateDataB = (values) => {
        let csTxnId = initialValuesB?.csTxnId;
        let formData = new FormData();
        formData.append('uptoPrevYearMonthTaxDeduction', parseFloat(values?.uptoPrevYearMonthTaxDeduction))
        formData.append(`uptoCurrYearMonthTaxDeduction`, parseFloat(values?.uptoCurrYearMonthTaxDeduction))
        formData.append(`prevYearTaxDeduction`, parseFloat(values?.prevYearTaxDeduction))
        formData.append(`currYearTaxDeduction`, parseFloat(values?.currYearTaxDeduction))
        formData.append(`currYearTargetTaxDeduction`, parseFloat(values?.currYearTargetTaxDeduction))
        masterService.updateReviewOfFinancialPositionWithFpsDetailsFor_B(csTxnId, formData).then(res => {
            if (res?.data?.status === "success") {
                showNotification("success", res?.data?.message);
                onChangeData(review, category);
                setShowModalB(false)
            } else {
                showNotification("warning", res?.data?.message);
            }
        })
    }


    const onClickUpdateDataC = (values) => {
        let csTxnId = initialValuesCii?.csTxnId;
        let formData = new FormData();
        formData.append('amount', parseFloat(values?.amount))
        masterService.updateReviewOfFinancialPositionWithFpsDetailsFor_C(csTxnId, formData).then(res => {
            if (res?.data?.status === "success") {
                showNotification("success", res?.data?.message);
                onClickChangeDataC(categoryId);
                onChangeData(review, category2)
                setShowModalCii(false)
            } else {
                showNotification("warning", res?.data?.message);
            }
        })
    }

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
                        <label htmlFor="review" className="fw-bold">Review of Financial Position along with FPS: <span className="text-danger">*</span>
                        </label>
                        <select className={"form-control"} value={review}
                            disabled={deptCode != 0}
                            onChange={(e) => {
                                const { name, value } = e.target
                                setReview(e.target.value)
                                onChangeData(e?.target?.value, null)
                            }}
                        >
                            <option value="">Select</option>
                            {reviewData?.map((option, i) => (
                                <option key={i} value={option?.itemId}>{option?.itemName}</option>
                            ))}
                        </select>




                    </Col>
                </Row>
                {review === "8(ii).a" &&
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
                                    <select className={"form-control"} value={department}
                                        onChange={(e) => {
                                            const { name, value } = e.target
                                            setDepartment(e.target.value)
                                            if (value == "") {
                                                onChangeData(review, null)
                                            } else {
                                                onChangeData(review, e?.target.value)
                                            }
                                        }}
                                    >
                                        <option value="">Select</option>
                                        {departments?.map((option, i) => (
                                            <option key={i} value={option}>{option}</option>
                                        ))}
                                    </select>
                                </Col>
                            </div>
                        </Row>

                        <Row className='mt-3'>
                            <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12} className="d-flex justify-content-end">
                                <span className="text-danger fw-bold">* Amount in Cr.</span>
                            </Col>
                            <TableForA
                                review={review}
                                data={detailsData}
                                currentUiDate={currentUiDate}
                                previousUiDate={previousUiDate}
                                onChangeData={onChangeData}
                                onClickEditData={onClickEditData}
                                isModal={isModal}
                            />
                            {/* <REGTable
                                columns={columns}
                                data={detailsData}
                            /> */}
                        </Row>
                    </>
                }
                {review === "8(ii).b" &&
                    <>

                        <Row className='mt-3'  >
                            <div className='d-flex justify-content-end'>
                                <Col xs={12} sm={12} md={4} lg={4} xl={4}
                                    xxl={4}  >
                                    <label htmlFor="categoryName" className="fw-bold"><FiFilter size={14} />&nbsp;Category: </label>
                                    <select className={"form-control"} value={category}
                                        onChange={(e) => {
                                            const { name, value } = e.target
                                            setCategory(e.target.value)
                                            onChangeData(review, e?.target.value)

                                        }}
                                    >
                                        <option value="">Select</option>
                                        {categoryList?.map((option, i) => (
                                            <option key={i} value={option}>{option}</option>
                                        ))}
                                    </select>
                                </Col>
                            </div>
                        </Row>


                        <Row className='mt-3'>
                            <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12} className="d-flex justify-content-end">
                                <span className="text-danger fw-bold">* Amount in Cr.</span>
                            </Col>

                            <TableForB
                                review={review}
                                data={detailsDataForB}
                                onChangeData={onChangeData}
                                onClickEditData={onClickEditDataB}
                                isModal={isModal}
                            />
                            {/* <REGTable
                                columns={columnsB}
                                data={detailsDataForB}
                            /> */}
                        </Row>
                    </>
                }
                {review === "8(ii).c" &&
                    <>

                        <Row className='mt-3'  >
                            <div className='d-flex justify-content-end'>
                                <Col xs={12} sm={12} md={4} lg={4} xl={4} xxl={4}  >
                                    <label htmlFor="categoryName" className="fw-bold"><FiFilter size={14} />&nbsp;Category:

                                    </label>
                                    <select className={"form-control"}
                                        value={category2}
                                        onChange={(e) => {
                                            const { name, value } = e.target
                                            setCategory2(e.target.value)
                                            onChangeData(review, e?.target.value)

                                        }}
                                    >
                                        <option value="">Select</option>
                                        {categoryList2?.map((option, i) => (
                                            <option key={i} value={option}>{option}</option>
                                        ))}
                                    </select>
                                </Col>
                            </div>
                        </Row>


                        <Row className='mt-3'>
                            <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12} className="d-flex justify-content-end">
                                <span className="text-danger fw-bold">* Amount in Cr.</span>
                            </Col>
                            <TableForC
                                review={review}
                                data={detailsDataForC}
                                onChangeData={onChangeData}
                                onClickEditData={onClickChangeDataC}
                                isModal={isModal}
                            />
                            {/* <REGTable
                                columns={columnsC}
                                data={detailsDataForC}
                            /> */}

                        </Row>
                    </>
                }

                {/* <REGTable
                    columns={columns}
                    data={detailsData}
                />

                <REGTable
                    columns={columnsB}
                    data={detailsDataForB}
                />

                <REGTable
                    columns={columnsC}
                    data={detailsDataForC}
                /> */}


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
                    show={showModalB}>
                    <Modal.Header className='d-flex justify-content-between'>
                        <Modal.Title className="fw-6">Edit </Modal.Title>
                        <div>
                            <Button variant="danger" onClick={() => { setShowModalB(false); }} >
                                Close
                            </Button>
                        </div>
                    </Modal.Header>
                    <Modal.Body>
                        <Container className='outer-page-content-container-big-large-withoutstyle'>
                            <Formik
                                initialValues={initialValuesB}
                                enableReinitialize={true}
                                validationSchema={Yup.object().shape({

                                })}
                                onSubmit={(values, { resetForm }) => {
                                    onClickUpdateDataB(values)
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
                                            <Col xs={12} sm={12} md={5} lg={5} xl={5} xxl={5}>
                                                <label className='fw-bold' htmlFor="uptoPrevYearMonthTaxDeduction">
                                                    Upto Previous Year Month Tax Deduction(Rs.Cr):<span className="text-danger">*</span>
                                                </label>
                                                <Field
                                                    type="number"
                                                    name="uptoPrevYearMonthTaxDeduction"
                                                    value={values?.uptoPrevYearMonthTaxDeduction}
                                                    className="form-control"


                                                    onChange={(e) => {

                                                        handleChange(e)

                                                    }}
                                                />
                                                {touched.uptoPrevYearMonthTaxDeduction && errors.uptoPrevYearMonthTaxDeduction && (
                                                    <small className="text-danger form-text">
                                                        {errors.uptoPrevYearMonthTaxDeduction}
                                                    </small>
                                                )}

                                            </Col>
                                            <Col xs={12} sm={12} md={5} lg={5} xl={5} xxl={5}>
                                                <label className='fw-bold' htmlFor="uptoCurrYearMonthTaxDeduction">
                                                    Upto Current Year Month Tax Deduction(Rs.Cr):<span className="text-danger">*</span>
                                                </label>
                                                <Field
                                                    type="number"
                                                    name="uptoCurrYearMonthTaxDeduction"
                                                    value={values?.uptoCurrYearMonthTaxDeduction}
                                                    className="form-control"
                                                    onChange={(e) => {
                                                        handleChange(e)
                                                    }}
                                                />
                                                {touched.uptoCurrYearMonthTaxDeduction && errors.uptoCurrYearMonthTaxDeduction && (
                                                    <small className="text-danger form-text">
                                                        {errors.uptoCurrYearMonthTaxDeduction}
                                                    </small>
                                                )}

                                            </Col>

                                        </Row>

                                        <Row className="mb-3">
                                            <Col xs={12} sm={12} md={4} lg={4} xl={4} xxl={4}>
                                                <label className='fw-bold' htmlFor="prevYearTaxDeduction">
                                                    Prev Year Tax Deduction(Rs.Cr):<span className="text-danger">*</span>
                                                </label>
                                                <Field
                                                    type="number"
                                                    name="prevYearTaxDeduction"
                                                    value={values?.prevYearTaxDeduction}
                                                    className="form-control"
                                                    onChange={(e) => {
                                                        handleChange(e)
                                                    }}
                                                />
                                                {touched.prevYearTaxDeduction && errors.prevYearTaxDeduction && (
                                                    <small className="text-danger form-text">
                                                        {errors.prevYearTaxDeduction}
                                                    </small>
                                                )}

                                            </Col>
                                            <Col xs={12} sm={12} md={4} lg={4} xl={4} xxl={4}>
                                                <label className='fw-bold' htmlFor="currYearTaxDeduction">
                                                    Current Year Tax Deduction(Rs.Cr):<span className="text-danger">*</span>
                                                </label>
                                                <Field
                                                    type="number"
                                                    name="currYearTaxDeduction"
                                                    value={values?.currYearTaxDeduction}
                                                    className="form-control"
                                                    onChange={(e) => {
                                                        handleChange(e)
                                                    }}
                                                />
                                                {touched.currYearTaxDeduction && errors.currYearTaxDeduction && (
                                                    <small className="text-danger form-text">
                                                        {errors.currYearTaxDeduction}
                                                    </small>
                                                )}

                                            </Col>
                                            <Col xs={12} sm={12} md={4} lg={4} xl={4} xxl={4}>
                                                <label className='fw-bold' htmlFor="currYearTargetTaxDeduction">
                                                    Curr Year Target Tax Deduction(Rs.Cr):<span className="text-danger">*</span>
                                                </label>
                                                <Field
                                                    type="number"
                                                    name="currYearTargetTaxDeduction"
                                                    value={values?.currYearTargetTaxDeduction}
                                                    className="form-control"
                                                    onChange={(e) => {
                                                        handleChange(e)
                                                    }}
                                                />
                                                {touched.currYearTargetTaxDeduction && errors.currYearTargetTaxDeduction && (
                                                    <small className="text-danger form-text">
                                                        {errors.currYearTargetTaxDeduction}
                                                    </small>
                                                )}

                                            </Col>
                                        </Row>

                                        <Row>
                                            <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12} className="d-flex justify-content-end">
                                                <Button type="submit" variant="success" className="me-2"> Update </Button>
                                                <Button type="button" variant="danger" onClick={() => { setShowModalB(false) }}>  Cancel </Button>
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
                    show={showModalC}>
                    <Modal.Header className='d-flex justify-content-between'>
                        <Modal.Title className="fw-6">Edit </Modal.Title>
                        <div>
                            <Button variant="danger" onClick={() => { setShowModalC(false); }} >
                                Close
                            </Button>
                        </div>
                    </Modal.Header>
                    <Modal.Body>
                        <Container className='outer-page-content-container-big-large-withoutstyle'>
                            <Row className='mt-3'>

                                <table className="table table-bordered table-hover" >
                                    <thead>
                                        <tr>
                                            <th style={{ backgroundColor: "#603913", color: "white" }}>S.NO</th>
                                            <th style={{ backgroundColor: "#603913", color: "white" }}>Month</th>
                                            <th style={{ backgroundColor: "#603913", color: "white" }}>Year</th>
                                            <th style={{ backgroundColor: "#603913", color: "white" }}>Amount</th>
                                            <th style={{ backgroundColor: "#603913", color: "white" }}>Edit</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {detailsDataForCii?.map((item, i) => (

                                            <tr>
                                                <td style={{ width: "65px" }}>{i + 1}</td>
                                                <td style={{ width: "300px" }}>{item?.monthName}</td>
                                                <td style={{ textAlign: "center" }}>{item?.yearId}</td>
                                                <td style={{ textAlign: "right" }}>{item?.amount}</td>
                                                <td className="d-flex justify-content-center"><Button size="sm" variant="success" className="me-2" onClick={() => {
                                                    onClickEditDataC(item);
                                                }}><EDIT_ICON
                                                    /></Button></td>
                                            </tr>

                                        ))}
                                    </tbody>
                                </table>

                            </Row>

                        </Container>
                    </Modal.Body>
                </Modal>

                <Modal size="sm"
                    aria-labelledby="contained-modal-title-vcenter"
                    centered
                    show={showModalCii}>
                    <Modal.Header className='d-flex justify-content-between'>
                        <Modal.Title className="fw-6">Edit </Modal.Title>
                        <div>
                            <Button variant="danger" onClick={() => { setShowModalCii(false); }} >
                                Close
                            </Button>
                        </div>
                    </Modal.Header>
                    <Modal.Body>
                        <Container className='outer-page-content-container-big-large-withoutstyle'>
                            <Formik
                                initialValues={initialValuesCii}
                                enableReinitialize={true}
                                validationSchema={Yup.object().shape({

                                })}
                                onSubmit={(values, { resetForm }) => {
                                    onClickUpdateDataC(values)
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
                                            <Col xs={12} sm={12} md={4} lg={4} xl={4} xxl={4}>
                                                <label className='fw-bold' htmlFor="monthName">
                                                    Month:<span className="text-danger">*</span>
                                                </label>
                                                <Field
                                                    type="text"
                                                    name="monthName"
                                                    value={values?.monthName}
                                                    className="form-control"
                                                    disabled


                                                    onChange={(e) => {

                                                        handleChange(e)

                                                    }}
                                                />
                                                {touched.monthName && errors.monthName && (
                                                    <small className="text-danger form-text">
                                                        {errors.monthName}
                                                    </small>
                                                )}

                                            </Col>
                                            <Col xs={12} sm={12} md={4} lg={4} xl={4} xxl={4}>
                                                <label className='fw-bold' htmlFor="yearId">
                                                    Year:<span className="text-danger">*</span>
                                                </label>
                                                <Field
                                                    type="text"
                                                    name="yearId"
                                                    value={values?.yearId}
                                                    className="form-control"
                                                    disabled
                                                    onChange={(e) => {
                                                        handleChange(e)
                                                    }}
                                                />
                                                {touched.yearId && errors.yearId && (
                                                    <small className="text-danger form-text">
                                                        {errors.yearId}
                                                    </small>
                                                )}

                                            </Col>
                                            <Col xs={12} sm={12} md={4} lg={4} xl={4} xxl={4}>
                                                <label className='fw-bold' htmlFor="amount">
                                                    Amount(Rs.Cr):<span className="text-danger">*</span>
                                                </label>
                                                <Field
                                                    type="number"
                                                    name="amount"
                                                    value={values?.amount}
                                                    className="form-control"
                                                    onChange={(e) => {
                                                        handleChange(e)
                                                    }}
                                                />
                                                {touched.amount && errors.amount && (
                                                    <small className="text-danger form-text">
                                                        {errors.amount}
                                                    </small>
                                                )}

                                            </Col>
                                        </Row>



                                        <Row>
                                            <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12} className="d-flex justify-content-end">
                                                <Button type="submit" variant="success" className="me-2"> Update </Button>
                                                <Button type="button" variant="danger" onClick={() => { setShowModalCii(false) }}>  Cancel </Button>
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
export default Item8iiServiceBulk;

const TableForA = ({ review, data, previousUiDate, currentUiDate, onChangeData, onClickEditData, isModal }) => {

    const [initialValues, setInitialValues] = useState({
        typeA: data,
    })

    const [isEdit, setIsEdit] = useState(false);

    useEffect(() => {
        setInitialValues({
            typeA: data,
        })
    }, [data])

    const onClickSave = (values) => {
        console.log('xyz', values);
        const formData = {
            review,
            ...values
        }
        masterService.updateReviewOfFinancialPositionWithFpsDetailsFor_A_Bulk(formData).then(res => {
            console.log('xyz', res.data);
            setIsEdit(false)
            onChangeData(review, null)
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
                                    {isEdit ? <></> : <>
                                        <th style={{ textAlign: 'center', width: '1%' }}>Edit</th>
                                    </>}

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
                                                            <td style={{ textAlign: 'center' }}>
                                                                <Button size="sm" variant="success" className="me-2" onClick={() => {
                                                                    onClickEditData(x);
                                                                }}>
                                                                    <EDIT_ICON
                                                                    />
                                                                </Button>
                                                            </td>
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

const TableForB = ({ review, data, onChangeData, onClickEditData, isModal }) => {

    const [initialValues, setInitialValues] = useState({
        typeB: data,
    })

    const [isEdit, setIsEdit] = useState(false);

    useEffect(() => {
        setInitialValues({
            typeB: data,
        })
    }, [data])

    const MyTextBox = (values, key, id, setFieldValue) => {
        return (
            <Field
                type="number"
                value={values?.typeB[id][key]}
                name={`typeB[${id}].${key}`}
                className="form-control"
                onChange={(e) => {
                    setFieldValue(e.target.name, e.target.value);
                }}
            />
        );
    }

    const onClickSave = (values) => {
        const formData = {
            review,
            ...values
        }
        masterService.updateReviewOfFinancialPositionWithFpsDetailsFor_A_Bulk(formData).then(res => {
            setIsEdit(false)
            onChangeData(review, null)
        })
    };

    return (<>
        <Formik

            initialValues={initialValues}

            enableReinitialize={true}

            validationSchema={Yup.object().shape({})}

            onSubmit={(values, { resetForm }) => { }}
        >
            {({ errors,
                handleSubmit, touched, values, setFieldValue,
                handleChange, setValues }) => (

                <form noValidate
                    onSubmit={handleSubmit} >
                    <div
                        className="daitable">
                        <Table
                            className='table table-bordered table-hover'
                            size='xl' >
                            <thead>
                                <tr>
                                    <th style={{ textAlign: 'center', width: '2%' }}>S.No</th>

                                    <th style={{ textAlign: 'center', width: '10%' }}>Category </th>
                                    <th style={{ textAlign: 'center', width: '3%' }}>Upto Previous Year Month Tax Deduction </th>
                                    <th style={{ textAlign: 'center', width: '3%' }}>Upto Current Year Month Tax Deduction  </th>

                                    <th style={{ textAlign: 'center', width: '3%' }}>Prev Year Tax Deduction  </th>
                                    <th style={{ textAlign: 'center', width: '3%' }}>Current Year Tax Deduction   </th>
                                    <th style={{ textAlign: 'center', width: '3%' }}>Curr Year Target Tax Deduction  </th>

                                    {isEdit ? <></> : <>
                                        <th style={{ textAlign: 'center', width: '1%' }}>Edit</th>
                                    </>}

                                </tr>
                            </thead>
                            <tbody>
                                <FieldArray name="data">
                                    {({ push, remove }) => <>
                                        {
                                            values?.typeB?.map((x, id) => <>
                                                <tr>
                                                    <td style={{ textAlign: 'left' }} className={x?.canEdit ? "" : "fw-bold"}>{x?.slNo}</td>
                                                    <td style={{ textAlign: 'left' }} className={x?.canEdit ? "" : "fw-bold"}>{(x?.categoryName)}</td>
                                                    {
                                                        isEdit ? <>
                                                            <td style={{ textAlign: 'right' }}>{x?.canEdit ? MyTextBox(values, 'uptoPrevYearMonthTaxDeduction', id, setFieldValue) : ""}</td>
                                                            <td style={{ textAlign: 'right' }}>{x?.canEdit ? MyTextBox(values, 'uptoCurrYearMonthTaxDeduction', id, setFieldValue) : ""}</td>

                                                            <td style={{ textAlign: 'right' }}>{x?.canEdit ? MyTextBox(values, 'prevYearTaxDeduction', id, setFieldValue) : ""}</td>
                                                            <td style={{ textAlign: 'right' }}>{x?.canEdit ? MyTextBox(values, 'currYearTaxDeduction', id, setFieldValue) : ""}</td>
                                                            <td style={{ textAlign: 'right' }}>{x?.canEdit ? MyTextBox(values, 'currYearTargetTaxDeduction', id, setFieldValue) : ""}</td>
                                                        </> : <>
                                                            <td style={{ textAlign: 'right' }}>{roundAmount(x?.uptoPrevYearMonthTaxDeduction)}</td>
                                                            <td style={{ textAlign: 'right' }}>{roundAmount(x?.uptoCurrYearMonthTaxDeduction)}</td>

                                                            <td style={{ textAlign: 'right' }}>{roundAmount(x?.prevYearTaxDeduction)}</td>
                                                            <td style={{ textAlign: 'right' }}>{roundAmount(x?.currYearTaxDeduction)}</td>
                                                            <td style={{ textAlign: 'right' }}>{roundAmount(x?.currYearTargetTaxDeduction)}</td>

                                                            <td style={{ textAlign: 'center' }}>
                                                                {
                                                                    x?.canEdit ? <>
                                                                        <Button size="sm" variant="success" className="me-2" onClick={() => {
                                                                            onClickEditData(x);
                                                                        }}>
                                                                            <EDIT_ICON
                                                                            />
                                                                        </Button>
                                                                    </> : <></>
                                                                }
                                                            </td>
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
                                            <td colSpan={isEdit ? 7 : 8}>
                                                <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12} className='d-flex justify-content-end align-items-center'>
                                                    {
                                                        isEdit ? <>
                                                            <Button variant="primary"
                                                                //  type="submit"
                                                                onClick={() => onClickSave(values)}
                                                            >
                                                                
                                                                Save</Button>
                                                            &nbsp;&nbsp;&nbsp;
                                                            <Button variant="warning"
                                                                onClick={() => { setIsEdit(!isEdit) }}
                                                            >Cancel
                                                            
                                                            </Button>
                                                        </> : <>
                                                            <Button variant="danger"
                                                                onClick={() => { setIsEdit(!isEdit) }}
                                                            >
                                                                Bulk Update
                                                                
                                                                </Button>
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

const TableForC = ({ review, data, onChangeData, onClickEditData, isModal }) => {

    const [initialValues, setInitialValues] = useState({
        typeC: data,
    })

    const [isEdit, setIsEdit] = useState(false);

    useEffect(() => {
        setInitialValues({
            typeC: data,
        })
    }, [data])

    const MyTextBox = (values, key, id, setFieldValue) => {
        return (
            <Field
                type="number"
                value={values?.typeC[id][key]}
                name={`typeC[${id}].${key}`}
                className="form-control"
                onChange={(e) => {
                    setFieldValue(e.target.name, e.target.value);
                }}
            />
        );
    }

    const onClickSave = (values) => {


        const keyMap = [
            { amount: 'june2023', id: 'june2023Id' },
            { amount: 'june2024', id: 'june2024Id' },
            { amount: 'july2023', id: 'july2023Id' },
            { amount: 'july2024', id: 'july2024Id' },
            { amount: 'aug2023', id: 'aug2023Id' },
            { amount: 'aug2024', id: 'aug2024Id' },
            { amount: 'sept2023', id: 'sept2023Id' },
            { amount: 'sept2024', id: 'sept2024Id' },
            { amount: 'oct2023', id: 'oct2023Id' },
            { amount: 'oct2024', id: 'oct2024Id' },
            { amount: 'total202324', id: 'total202324Id' },
            { amount: 'total202425', id: 'total202425Id' },
        ]
        var res = [];
        values.typeC.forEach(x => {
            keyMap.forEach(y => {
                res.push({
                    csTxnId: x[y?.id],
                    amount: x[y?.amount]
                })
            })
        })

        const formData = {
            review,
            typeC: res
        }


        masterService.updateReviewOfFinancialPositionWithFpsDetailsFor_A_Bulk(formData)
        .then(res => {

            setIsEdit(false)

            onChangeData(review, null)
        })
    };

    return (<>
        <Formik 
        initialValues={initialValues}
            enableReinitialize={true}
            validationSchema={Yup.object().shape({})}

            onSubmit={(values, { resetForm }) => {

            }}
        >
            {({ errors, handleSubmit, 
            touched, values, 
            setFieldValue, handleChange, setValues }) => (

                <form noValidate onSubmit={handleSubmit} 
                
                >
                    <div className="daitable"
                    
                    >
                        <Table className='table table-bordered table-hover' size='xl' 
                        
                        >
                            <thead>
                                <tr>
                                    <th style={{ textAlign: 'center', width: '1.5%' }}>S.No</th>

                                    <th style={{ textAlign: 'center', width: '5%' }}>Category  </th>
                                    <th style={{ textAlign: 'center', width: '1.5%' }}>June 2023 </th>
                                    <th style={{ textAlign: 'center', width: '1.5%' }}>June 2024  </th>
                                    <th style={{ textAlign: 'center', width: '1.5%' }}>July 2023  </th>
                                    <th style={{ textAlign: 'center', width: '1.5%' }}>July 2024  </th>

                                    <th style={{ textAlign: 'center', width: '1.5%' }}>Aug 2023 </th>
                                    <th style={{ textAlign: 'center', width: '1.5%' }}>Aug 2024  </th>
                                    <th style={{ textAlign: 'center', width: '1.5%' }}>Sept 2023  </th>
                                    <th style={{ textAlign: 'center', width: '1.5%' }}>Sept 2024 </th>
                                    <th style={{ textAlign: 'center', width: '1.5%' }}>Oct 2023  </th>

                                    <th style={{ textAlign: 'center', width: '1.5%' }}>Oct 2024  </th>
                                    <th style={{ textAlign: 'center', width: '1.5%' }}>Total 2023-24 </th>
                                    <th style={{ textAlign: 'center', width: '1.5%' }}>Total 2024-25  </th>

                                    {isEdit ? <></> : <>
                                        <th style={{ textAlign: 'center', width: '1.5%' }}>Edit</th>
                                    </>}

                                </tr>
                            </thead>
                            <tbody>
                                <FieldArray name="data">
                                    {({ push, remove }) => <>
                                        {
                                            values?.typeC?.map((x, id) => <>
                                                <tr>
                                                    <td style={{ textAlign: 'center' }} className={x?.canEdit ? "" : "fw-bold"}>{(x?.slNo)}</td>
                                                    <td style={{ textAlign: 'left' }} className={x?.canEdit ? "" : "fw-bold"}>{(x?.categoryName)}</td>
                                                    {
                                                        isEdit ? <>
                                                            <td style={{ textAlign: 'right' }}>{x?.canEdit ? MyTextBox(values, 'june2023', id, setFieldValue) : ""}</td>
                                                            <td style={{ textAlign: 'right' }}>{x?.canEdit ? MyTextBox(values, 'june2024', id, setFieldValue) : ""}</td>
                                                            <td style={{ textAlign: 'right' }}>{x?.canEdit ? MyTextBox(values, 'july2023', id, setFieldValue) : ""}</td>
                                                            <td style={{ textAlign: 'right' }}>{x?.canEdit ? MyTextBox(values, 'july2024', id, setFieldValue) : ""}</td>
                                                            <td style={{ textAlign: 'right' }}>{x?.canEdit ? MyTextBox(values, 'aug2023', id, setFieldValue) : ""}</td>

                                                            <td style={{ textAlign: 'right' }}>{x?.canEdit ? MyTextBox(values, 'aug2024', id, setFieldValue) : ""}</td>
                                                            <td style={{ textAlign: 'right' }}>{x?.canEdit ? MyTextBox(values, 'sept2023', id, setFieldValue) : ""}</td>
                                                            <td style={{ textAlign: 'right' }}>{x?.canEdit ? MyTextBox(values, 'sept2024', id, setFieldValue) : ""}</td>
                                                            <td style={{ textAlign: 'right' }}>{x?.canEdit ? MyTextBox(values, 'oct2023', id, setFieldValue) : ""}</td>
                                                            <td style={{ textAlign: 'right' }}>{x?.canEdit ? MyTextBox(values, 'oct2024', id, setFieldValue) : ""}</td>

                                                            <td style={{ textAlign: 'right' }}>{x?.canEdit ? roundAmount(x?.total202324) : ""}</td>
                                                            <td style={{ textAlign: 'right' }}>{x?.canEdit ? roundAmount(x?.total202425) : ""}</td>
                                                        </> : <>

                                                            <td style={{ textAlign: 'right' }}>{roundAmount(x?.june2023)}</td>
                                                            <td style={{ textAlign: 'right' }}>{roundAmount(x?.june2024)}</td>
                                                            <td style={{ textAlign: 'right' }}>{roundAmount(x?.july2023)}</td>
                                                            <td style={{ textAlign: 'right' }}>{roundAmount(x?.july2024)}</td>
                                                            <td style={{ textAlign: 'right' }}>{roundAmount(x?.aug2023)}</td>

                                                            <td style={{ textAlign: 'right' }}>{roundAmount(x?.aug2024)}</td>
                                                            <td style={{ textAlign: 'right' }}>{roundAmount(x?.sept2023)}</td>
                                                            <td style={{ textAlign: 'right' }}>{roundAmount(x?.sept2024)}</td>
                                                            <td style={{ textAlign: 'right' }}>{roundAmount(x?.oct2023)}</td>
                                                            <td style={{ textAlign: 'right' }}>{roundAmount(x?.oct2024)}</td>

                                                            <td style={{ textAlign: 'right' }}>{roundAmount(x?.total202324)}</td>
                                                            <td style={{ textAlign: 'right' }}>{roundAmount(x?.total202425)}</td>

                                                            <td style={{ textAlign: 'center' }}>
                                                                {
                                                                    x?.canEdit ? <>
                                                                        <Button size="sm" variant="success" className="me-2" onClick={() => {
                                                                            onClickEditData(x?.categoryId);
                                                                        }}>
                                                                            <EDIT_ICON
                                                                            />
                                                                        </Button>
                                                                    </> : <></>
                                                                }
                                                            </td>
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
                                            <td colSpan={isEdit ? 14 : 15}>
                                                <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12} className='d-flex justify-content-end align-items-center'>
                                                    {
                                                        isEdit ? <>
                                                            <Button variant="primary"

                                                                //  type="submit"
                                                                onClick={() => onClickSave(values)}
                                                            >Save</Button>
                                                            &nbsp;&nbsp;&nbsp;

                                                            
                                                            <Button 
                                                            
                                                            variant="warning"
                                                                onClick={() => { setIsEdit(!isEdit) }}
                                                            >Cancel</Button>
                                                        </> : <>
                                                            <Button 
                                                            
                                                            variant="danger"
                                                                onClick={() => { setIsEdit(!isEdit) }}
                                                            >Bulk Update
                                                            
                                                            </Button>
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