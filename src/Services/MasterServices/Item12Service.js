import React, { useEffect, useState } from 'react';
import FormHeader from '../../Components/Header/FormHeader';
import { Button, Col, Container, Form, Modal, Row } from 'react-bootstrap';
import StickyRowTopStrip from '../../Components/utils/StickyRowTopStrip';
import { BsFillPlusCircleFill } from 'react-icons/bs';
import masterService from '../CommonServices/masterService';
import REGTable from '../Tables/RegularTable';
import { changeDateFormatForUpdatedOn, dateFormatStringWithoutTimeStamp, EDIT_ICON, showNotification, VIEW_ICON } from '../CommonServices/commonFunctions';
import * as Yup from 'yup'
import { Field, Formik } from 'formik';

const Item12Service = ({ historyItemId, isModal, isHistoryModal, historyDeptCode, fromDate, toDate }) => {

    const [data, setData] = useState([]);
    const [mainData, setMainData] = useState([]);
    const [showModal, setShowModal] = useState(false);
    const [maxId, setMaxId] = useState(null);
    const [title, setTitle] = useState("Involvement of premier institutions in Andhra Pradesh and outside with Governance in Andhra Pradesh");
    const [updateHistoryModal, setUpdateHistoryModal] = useState(false);
    const [updateHistoryData, setUpdateHistoryData] = useState([]);
    const [initialValues, setInitialValues] = useState({
        csTxnId: null,
        itemId: '',
        subItemId: '',
        nameOfTheInstitute: '',
        areaOfExpertise: '',
        proposedValueImpInGov: ''
    })
    useEffect(() => {
        getItemNameBySchemeName("12")
        getAll()
    }, [])
    const [filter, setFilter] = useState('all');

    const getItemNameBySchemeName = (code) => {
        masterService.getItemNameBySchemeName(code).then(res => {
            setTitle(res.data)
        })
    }

    const getAll = () => {
        if (isHistoryModal) {
            masterService.getItemChangeHistory(historyItemId, historyDeptCode, fromDate, toDate).then(res => {
                setFilter('all')
                setShowModal(false)
                setMainData(res.data)
                setData(res.data)
            })
        } else {
            masterService.getAll('12').then(res => {
                setFilter('all')
                setShowModal(false)
                setMainData(res.data)
                setData(res.data)
            })
        }
    }

    const getUpdatedHistoryDetails = (csTxnId) => {
        masterService.getUpdatedHistoryDetails(csTxnId, 12).then(res => {
            setUpdateHistoryData(res?.data)
            // setModalHeading(heading)
        })
    }

    const columns = [
        {
            id: "item_id",
            Header: () => <div style={{ textAlign: "center" }}>Item ID</div>,
            accessor: "itemId"
        },
        {
            id: "sub_item_id",
            Header: () => <div style={{ textAlign: "center" }}>Sub Item ID</div>,
            accessor: "subItemId"
        },
        {
            id: "name_of_the_institute",
            Header: () => <div style={{ textAlign: "center" }}>Name of Institute</div>,
            accessor: "nameOfTheInstitute"
        },
        {
            id: "area_of_expertise",
            Header: () => <div style={{ textAlign: "center" }}>Area of Expertise</div>,
            accessor: "areaOfExpertise"
        },
        {
            id: "proposed_value_improvements_in_governance",
            Header: () => <div style={{ textAlign: "center" }}>Proposed Value Improvements In Governance</div>,
            accessor: "proposedValueImpInGov"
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
            Header: () => <div style={
                { textAlign: "center" }}>View</div>,

            accessor: (originalRow, index) => (
                <div style={{ textAlign: "center" }}
                >
                    <VIEW_ICON
                        className="text-primary"
                        size="20"
                        onClick={() => {
                            getUpdatedHistoryDetails(originalRow?.csTxnId)
                            setUpdateHistoryModal(true);
                        }}

                    />
                </div>
            ),
            button: true,
        },
        ...(isModal ? [] : [
            {
                id: "Edit",
                Header: () => <div style={{ textAlign: "center" }}>Edit</div>,
                accessor: (originalRow, index) => (
                    <div style={{ textAlign: "center" }}
                    >
                        <EDIT_ICON
                            className="text-primary"
                            size="20"
                            onClick={() => {
                                onEditClick(originalRow)
                                setShowModal(true)
                            }}
                        />
                    </div>
                ),
                button: true,
            }
        ])
    ]
    const updateHistoryColumns = [
        {
            id: "S.No",
            Header: () => <div style={
                { textAlign: "center" }}>S.No</div>,

            Footer: "",
            accessor: (originalRow, index) => index + 1,
            Cell: ({ cell: { value } }) => (
                <div style={
                    { textAlign: "center" }}>
                    {value}</div>
            ),
        },
        {
            id: "name_of_the_institute",

            Header: () => <div style={{ textAlign: "center" }}>Name of Institute</div>,

            accessor: "nameOfTheInstitute"
        },
        {
            id: "area_of_expertise",


            Header: () => <div style={{ textAlign: "center" }}>Area of Expertise</div>,


            accessor: "areaOfExpertise"
        },
        {
            id: "proposed_value_improvements_in_governance",

            Header: () => <div style={{ textAlign: "center" }}>Proposed Value Improvements In Governance</div>,


            accessor: "proposedValueImpInGov"
        },
        {
            Header: 'Updated On',
            accessor: originalRow => dateFormatStringWithoutTimeStamp(originalRow?.deletedOn) || "-",
            Cell: ({ cell: { value } }) => (
                < div
                    className="text-center"
                >{value}
                </div>),
        },
    ];

    const onClickConfirm = (values) => {
        masterService.saveItem(values).then(res => {
            if (res.data.status === "success") {
                showNotification("success", res.data.message)
                getAll()
            }
            else {
                showNotification("error", res.data.message)
            }
        })
    }

    const onAddClick = () => {
        setInitialValues({
            csTxnId: null,
            itemId: '',
            subItemId: '',
            nameOfTheInstitute: '',
            areaOfExpertise: '',
            proposedValueImpInGov: '',
            isEdit: false
        })
    }

    const onEditClick = (values) => {
        setInitialValues({
            csTxnId: values?.csTxnId,
            itemId: values?.itemId || '',
            subItemId: values?.subItemId || '',
            nameOfTheInstitute: values?.nameOfTheInstitute || '',
            areaOfExpertise: values?.areaOfExpertise || '',
            proposedValueImpInGov: values?.proposedValueImpInGov || '',
            isEdit: true
        })
    }

    const filterData = (itemId, data) => {
        if (itemId == 'all') {
            setData(data)
        } else {
            setData(data.filter(x => x?.itemId == itemId))
        }
    }

    const getMaxId = (itemId, setFieldValue) => {
        masterService.item12MaxId(itemId).then(res => {
            // setMaxId(res.data)
            if (initialValues?.itemId == itemId) {
                setFieldValue('subItemId', initialValues?.subItemId)
            } else {
                setFieldValue('subItemId', res.data)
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
                            <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12} className="page-titlespacing mb-0 ">
                                {/* <div className="inner-herbpage-service-title-menu m-0">
                                    <h1 className=''>{title}</h1>
                                </div> */}
                            </Col>
                        </Row>
                    </Container>
                </>
            }

            <Container className={isModal ? "" : "outer-page-content-container-big-large "}>
                {
                    isModal ? <>

                    </> : <>

                        <StickyRowTopStrip
                            title={title}
                        />

                        <Row className="mb-2">
                            <Col xs={12} sm={12} md={4} lg={12} xl={12} xxl={12} className='d-flex justify-content-end'>
                                <Button onClick={() => {
                                    onAddClick()
                                    setShowModal(true)
                                }} variant='warning'>
                                    <BsFillPlusCircleFill className='fs-6' />&nbsp;Add
                                </Button>
                            </Col>
                        </Row>
                    </>
                }

                <Row>
                    <Col xs={12} sm={12} md={4} lg={4} xl={4} xxl={4}>
                        <label htmlFor="itemId">
                            Item ID<span className="text-danger">*</span>
                        </label>
                        <Form.Select
                            name="itemId"
                            className="form-control"
                            value={filter}
                            onChange={(e) => {
                                // handleChange(e);
                                setFilter(e.target.value)
                                filterData(e.target.value, mainData)
                            }}
                        >
                            <option value='all'>ALL</option>
                            <option value='12A'>12A</option>
                            <option value='12B'>12B</option>
                        </Form.Select>
                    </Col>
                </Row>

                <REGTable
                    columns={columns}
                    data={data}
                />


            </Container >


            <Modal size="lg"
                aria-labelledby="contained-modal-title-vcenter"
                centered
                show={showModal}
            >
                <Modal.Header>
                    <Col xs={12} sm={12} md={11} lg={11} xl={11} xxl={11} >
                        <Modal.Title>
                            {initialValues?.isEdit ? 'Update' : 'Add'}
                        </Modal.Title>
                    </Col>
                    <Col xs={12} sm={12} md={1} lg={1} xl={1} xxl={1} className='text-end'>
                        <Button
                            type="button"
                            variant="danger"
                            onClick={() => {
                                setShowModal(false);
                            }}
                        >
                            Close
                        </Button>
                    </Col>
                </Modal.Header>

                <Modal.Body>
                    <Formik
                        initialValues={initialValues}
                        enableReinitialize={true}
                        validationSchema={Yup.object().shape({


                        })}
                        onSubmit={(values, { resetForm }) => {
                            onClickConfirm(values);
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
                                <Row className="m-3">
                                    <Col xs={12} sm={12} md={4} lg={4} xl={4} xxl={4}>
                                        <label htmlFor="itemId">
                                            Item ID<span className="text-danger">*</span>
                                        </label>
                                        <Form.Select
                                            name="itemId"
                                            value={values?.itemId}
                                            className="form-control"
                                            onChange={(e) => {
                                                handleChange(e);
                                                getMaxId(e.target.value, setFieldValue)
                                            }}
                                        >
                                            <option value=''>--select--</option>
                                            <option value='12A'>12A</option>
                                            <option value='12B'>12B</option>
                                        </Form.Select>
                                        {touched.itemId && errors.itemId && (
                                            <small className="text-danger form-text">
                                                {errors.itemId}
                                            </small>
                                        )}
                                    </Col>

                                    <Col xs={12} sm={12} md={4} lg={4} xl={4} xxl={4}>
                                        <label htmlFor="subItemId">
                                            Sub Item ID<span className="text-danger">*</span>
                                        </label>
                                        <Field
                                            type="text"
                                            name="subItemId"
                                            value={values?.subItemId}
                                            className="form-control"
                                            onChange={(e) => {
                                                handleChange(e);
                                            }}
                                        />
                                        {touched.subItemId && errors.subItemId && (
                                            <small className="text-danger form-text">
                                                {errors.subItemId}
                                            </small>
                                        )}
                                    </Col>
                                </Row>
                                <Row className="m-3">
                                    <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                                        <label htmlFor="nameOfTheInstitute">
                                            Name of Institute<span className="text-danger">*</span>
                                        </label>
                                        <Form.Control
                                            as="textarea"
                                            maxLength={100}
                                            rows={3}
                                            name={`nameOfTheInstitute`}
                                            value={values?.nameOfTheInstitute}
                                            className="form-control"
                                            onChange={(e) => {
                                                setFieldValue(e.target.name, e.target.value);
                                            }}
                                        />
                                        {touched.nameOfTheInstitute && errors.nameOfTheInstitute && (
                                            <small className="text-danger form-text">
                                                {errors.nameOfTheInstitute}
                                            </small>
                                        )}
                                    </Col>
                                </Row>
                                <Row className="m-3">
                                    <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                                        <label htmlFor="areaOfExpertise">
                                            Area of Expertise<span className="text-danger">*</span>
                                        </label>
                                        <Form.Control
                                            as="textarea"
                                            maxLength={100}
                                            rows={3}
                                            name={`areaOfExpertise`}
                                            value={values?.areaOfExpertise}
                                            className="form-control"
                                            onChange={(e) => {
                                                setFieldValue(e.target.name, e.target.value);
                                            }}
                                        />
                                        {touched.areaOfExpertise && errors.areaOfExpertise && (
                                            <small className="text-danger form-text">
                                                {errors.areaOfExpertise}
                                            </small>
                                        )}
                                    </Col>
                                </Row>
                                <Row className="m-3">
                                    <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                                        <label htmlFor="proposedValueImpInGov">
                                            Proposed Value Improvements In Governance<span className="text-danger">*</span>
                                        </label>
                                        <Form.Control
                                            as="textarea"
                                            maxLength={100}
                                            rows={3}
                                            name={`proposedValueImpInGov`}
                                            value={values?.proposedValueImpInGov}
                                            className="form-control"
                                            onChange={(e) => {
                                                setFieldValue(e.target.name, e.target.value);
                                            }}
                                        />
                                        {touched.proposedValueImpInGov && errors.proposedValueImpInGov && (
                                            <small className="text-danger form-text">
                                                {errors.proposedValueImpInGov}
                                            </small>
                                        )}
                                    </Col>
                                </Row>

                                <Row className="m-3">
                                    <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                                        <Button type="submit">
                                            {values?.isEdit ? "Update " : "Save "}
                                        </Button>
                                        &nbsp; &nbsp; &nbsp;
                                        <Button
                                            type="button"
                                            variant="warning"
                                            onClick={() => {
                                                setShowModal(false);
                                            }}
                                        >
                                            Cancel </Button>

                                    </Col>
                                </Row>
                            </form>
                        )}
                    </Formik>
                </Modal.Body>
            </Modal>


            <Modal
                size="xl"


                centered
                aria-labelledby="contained-modal-title-vcenter"


                show={updateHistoryModal}
            >
                <Modal.Header>
                    <Col
                        xs={12} sm={12} md={11} lg={11} xl={11} xxl={11}>

                        <Modal.Title>
                            Change History

                        </Modal.Title>


                    </Col>
                    <Col xs={12} sm={12} md={1} lg={1} xl={1}
                        xxl={1} className='text-end'>
                        <Button
                            variant="danger"
                            onClick={() => { setUpdateHistoryModal(false); }} >


                            Close

                        </Button>
                    </Col>
                </Modal.Header>

                <Modal.Body>


                    <Container
                        className='outer-page-content-container-big-large-withoutstyle'

                    >
                        {
                            updateHistoryData?.length > 0 ?
                                <Col
                                    xs={12}
                                    sm={12} md={12}
                                    lg={12} xl={12}
                                    xxl={12}>
                                    <REGTable
                                        data={updateHistoryData}


                                        columns={updateHistoryColumns}
                                        paginationPerPage="10"
                                        pagination={true}


                                        persistTableHead={true}
                                    />
                                </Col>
                                :
                                <Col xs={12}
                                    sm={12} md={12} lg={12}
                                    xl={12} xxl={12}>
                                    <h5 style={{ textAlign: 'center' }}>
                                        There is No History Available For Priority Subjects

                                    </h5>
                                </Col>}
                        <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12} className="d-flex justify-content-end">
                            <Button
                                size='sm'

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

        </>)

}
export default Item12Service;
