import { Field, Formik } from 'formik';
import React, { useEffect, useState } from 'react';
import { Button, Col, Container, Form, Modal, OverlayTrigger, Row, Tooltip } from 'react-bootstrap';
import { BiPlusCircle } from 'react-icons/bi';
import * as Yup from 'yup';
import masterService from '../CommonServices/masterService';
import StickyRowTopStrip from '../../Components/utils/StickyRowTopStrip';
import { ADD_ICON, DELETE_ICON, DETAILS_OF_WORK_LENGTH, DeleteConfirmationPopupWithIcon, EDIT_ICON, OnlyNumbers, VIEW_ICON, dateFormatStringWithoutTimeStamp, isValidNameWithSpecialCharacters, isValidNumberWithZero, remaininCharacters, showNotification } from '../CommonServices/commonFunctions';
import FormHeader from '../../Components/Header/FormHeader';
import REGTable from '../Tables/RegularTable';
import { MdClose } from 'react-icons/md';

const ItemOneItemAddingMaster = (props) => {
    const [itemsList, setItemsList] = useState([]);
    const [itemNameDropDown, setItemNameDropDown] = useState([]);
    const [itemIdDropDown, setItemIdDropDown] = useState([]);
    const [maxNoOfItem, setMaxNoOfItem] = useState([]);
    const [showModal, setshowModal] = useState(false);
    const [uniqueItemSlNo, setUniqueItemSlNo] = useState("");
    const [showItemIdTextField, setShowItemIdTextField] = useState(false);
    const [showItemNameTextField, setShowItemNameTextField] = useState(false);

    const [initialValues, setInitialValues] = useState({
        isEdit: false,
        itemId: '',
        itemNo: '',
        itemName: '',
        itemDesc: '',
    })

    const columns = [
        {
            id: "S.No",
            Header: () => <div style={{ textAlign: "center" }}>S.No</div>,
            Footer: '',
            accessor: (originalRow, index) => index + 1,
            Cell: ({ cell: { value } }) => (< div style={{ textAlign: "center" }}>{value}</div>)
        },
        {
            id: "ItemNo",
            Header: () => <div style={{ textAlign: "center" }}>ItemNo</div>,
            Footer: '',
            accessor: (originalRow, index) => originalRow?.itemNo,
            Cell: ({ cell: { value } }) => (< div style={{ textAlign: "center" }}>{value}</div>)
        },
        {
            id: "ItemId",
            Header: () => <div style={{ textAlign: "center" }}>ItemId</div>,
            Footer: '',
            accessor: (originalRow, index) => originalRow?.itemId,
            Cell: ({ cell: { value } }) => (< div style={{ textAlign: "center" }}>{value}</div>)
        },
        {
            id: "Item Name",
            Header: () => <div style={{ textAlign: "left" }}>Item Name</div>,
            Footer: '',
            accessor: (originalRow, index) => originalRow?.itemName,
            Cell: ({ cell: { value } }) => (< div style={{ textAlign: "left" }}>{value}</div>)
        },

        {
            id: "Item Decription",
            Header: () => <div style={{ textAlign: "left" }}>Item Description</div>,
            Footer: '',
            accessor: (originalRow, index) => originalRow?.itemDesc,
            Cell: ({ cell: { value } }) => (< div style={{ textAlign: "left" }}>{value || '-'}</div>)
        },

        {
            id: 'Action',
            Header: () => (<div style={{ textAlign: "center" }}>Action</div>),
            accessor: (originalRow, index) =>
                <div style={{ textAlign: "center" }}>

                    <EDIT_ICON size="20" className="text-primary" onClick={() => {
                        onEditClick(originalRow)
                        setUniqueItemSlNo(originalRow?.itemSlNo)
                    }} />

                </div>,
            button: true,
        },

    ]

    const getItemsList = () => {
        masterService.getItemOneMst().then((res) => {
            setItemsList(res?.data);
        });
    };


    const getItemNameDropDown = () => {
        masterService.getItemNameDropDown().then((res) => {
            setItemNameDropDown(res?.data);
            setItemIdDropDown(res?.data)
        });
    };



    useEffect(() => {
        getItemsList()
        getItemNameDropDown()

    }, [])

    const OnClickSave = (values) => {
        if (values?.isEdit) {
            masterService.updateItemOneMaster(uniqueItemSlNo, values).then(res => {
                if (res?.data?.status === 'success') {
                    showNotification('success', res?.data?.message)
                    getItemsList();
                    getItemNameDropDown();
                    setshowModal(false)
                }
                else if (res?.data?.status === 'error') {
                    showNotification("error", res?.data?.message)
                }
            })
        }
        else {
            masterService.saveItemOneMaster(values).then(res => {
                if (res?.data?.status === 'success') {
                    showNotification('success', res?.data?.message)
                    getItemsList();
                    getItemNameDropDown();
                    setshowModal(false)
                }
                else if (res?.data?.status === 'error') {
                    showNotification("error", res?.data?.message)
                }
            })
        }

    }

    const onClickAdd = () => {
        setInitialValues({
            ...initialValues,
            itemNo: '',
            itemId: '',
            itemName: '',
            itemDesc: '',
            isEdit: false,

        })
        setshowModal(true);
    }

    const onEditClick = (originalRow) => {
        setInitialValues({
            ...initialValues,
            itemNo: originalRow?.itemNo,
            itemId: originalRow?.itemId,
            itemName: originalRow?.itemName,
            itemDesc: originalRow?.itemDesc,
            isEdit: true,

        })
        setshowModal(true)
    }



    return (
        <>
            <div>
                <FormHeader formHeading=""></FormHeader>
                <Container fluid className='outer-page-content-container-big-large-withoutstyle'>
                    <Row className='mb-4'>
                        <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12} className="page-titlespacing mb-0 ">
                            <div className="inner-herbpage-service-title-menu m-0">
                                <h1 className=''>Vision Document Question Adding Master</h1>
                            </div>
                        </Col>
                    </Row>
                </Container>
                <Container className="outer-page-content-container-big-large">
                    <StickyRowTopStrip />
                    <Row className="m-2 mb-2">

                        <Col xs={12} sm={12} md={4} lg={12} xl={12} xxl={12} style={{ textAlign: 'right' }} >
                            <Button size='sm' variant="primary" onClick={() => {
                                onClickAdd()
                            }}> <BiPlusCircle />Add </Button>&nbsp;
                        </Col>
                    </Row>
                    <Row className="mt-2">
                        <Col xs={12} sm={12} md={9} lg={9} xl={9} xxl={9}></Col>
                        <div >
                            <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                                <REGTable
                                    columns={columns}
                                    data={itemsList}
                                    persistTableHead={true}
                                    enableStickyHeader={true}
                                />
                            </Col>
                        </div>
                    </Row>
                    <Modal size="xl"
                        aria-labelledby="contained-modal-title-vcenter"
                        centered
                        show={showModal}>
                        <Modal.Header>
                            <Modal.Title>{initialValues?.isEdit ? "Edit" : "Add"} </Modal.Title>
                        </Modal.Header>
                        <Modal.Body>
                            <Container>
                                <Formik initialValues={initialValues}
                                    enableReinitialize={true}
                                    validationSchema={
                                        Yup.object().shape({
                                            itemNo: Yup.number().nullable().required("Required"),
                                            itemId: Yup.string().nullable().required('Required'),
                                            itemName: Yup.string().nullable().required('Required'),
                                            itemDesc: Yup.string().nullable().required("Required"),

                                        })}

                                    onSubmit={(values, { resetForm }) => {

                                        OnClickSave(values);
                                    }}
                                >
                                    {({ errors, handleSubmit, touched, values, setFieldValue, handleChange, setValues }) => (
                                        <form noValidate onSubmit={handleSubmit}
                                        >
                                            <Row className='m-3'>
                                                <Col xs={12} sm={12} md={6} lg={6} xl={6} xxl={6}>
                                                    <p style={{ color: 'red' }}><b>Note :</b>Click Add icon To add New item Id and Item Name</p>
                                                </Col>
                                            </Row>
                                            <Row className='m-3'>
                                                {showItemIdTextField == false ? (
                                                    <Col xs={12} sm={12} md={4} lg={4} xl={4} xxl={4}>
                                                        <label htmlFor="itemId">
                                                            <b> Item Id :</b><span className="text-danger">*</span>
                                                        </label>
                                                        <Field name="itemId">
                                                            {({ field }) => (
                                                                <div className="d-flex align-items-center">
                                                                    <Form.Select
                                                                        {...field}

                                                                        onChange={(e) => {
                                                                            const selectedValue = e.target.value;
                                                                            setFieldValue("itemId", selectedValue);
                                                                            {
                                                                                values?.isEdit == false &&
                                                                                    masterService.getMaxNoOfItem(selectedValue).then((res) => {
                                                                                        const newItemNo = (res?.data || 0) + 1;
                                                                                        setFieldValue("itemNo", newItemNo);
                                                                                    });
                                                                            }

                                                                        }}
                                                                        value={values?.itemId}
                                                                        className="me-2"
                                                                    >
                                                                        <option value="">--Select--</option>
                                                                        {itemIdDropDown?.map((option, i) => (
                                                                            <option key={i} value={option?.itemId}>{option?.itemId}</option>
                                                                        ))}
                                                                    </Form.Select>

                                                                    <ADD_ICON
                                                                        size="20px"
                                                                        onClick={() => {
                                                                            setShowItemIdTextField(true)
                                                                            setFieldValue("itemId", "")
                                                                            setFieldValue("itemNo", "")
                                                                            setFieldValue("itemName", "")
                                                                        }}
                                                                        style={{ cursor: "pointer" }}
                                                                    />

                                                                </div>
                                                            )}
                                                        </Field>
                                                        {touched.itemId && errors.itemId && (
                                                            <small className="text-danger form-text">{errors.itemId}</small>
                                                        )}
                                                    </Col>
                                                ) : (
                                                    <Col xs={12} sm={12} md={4} lg={4} xl={4} xxl={4}>
                                                        <label htmlFor="itemId">
                                                            <b> Item Id :</b><span className="text-danger">*</span>
                                                        </label>
                                                        <Field
                                                            type="text"
                                                            name="itemId"
                                                            value={values?.itemId || ""}
                                                            className="form-control"
                                                            onChange={(e) => {
                                                                handleChange(e);
                                                                setFieldValue("itemNo", 1)
                                                            }}
                                                        />
                                                        {touched.itemId && errors.itemId && (
                                                            <small className="text-danger form-text">
                                                                {errors.itemId}
                                                            </small>
                                                        )}
                                                    </Col>
                                                )}
                                                {showItemNameTextField == false ?
                                                    <Col xs={12} sm={12} md={4} lg={4} xl={4} xxl={4}>
                                                        <label htmlFor="itemName">
                                                            <b> Item Name :</b><span className="text-danger">*</span>
                                                        </label>
                                                        <Field name="itemName">
                                                            {({ field }) => (
                                                                <div className="d-flex align-items-center">
                                                                    <Form.Select
                                                                        {...field}
                                                                        onChange={(e) => {
                                                                            setFieldValue("itemName", e.target.value);
                                                                        }}
                                                                        value={values.itemName}
                                                                        className="me-2"
                                                                    >
                                                                        <option value="">--Select--</option>
                                                                        {itemNameDropDown?.map((option, i) => (
                                                                            <option key={i} value={option?.itemName}>{option?.itemName}</option>
                                                                        ))}
                                                                    </Form.Select>

                                                                    <ADD_ICON
                                                                        size="20px"
                                                                        onClick={() => {
                                                                            setShowItemNameTextField(true)
                                                                            setFieldValue("itemName", "")
                                                                            // setFieldValue("itemId", "")
                                                                        }
                                                                        }
                                                                        style={{ cursor: "pointer" }}
                                                                    />

                                                                </div>
                                                            )}
                                                        </Field>
                                                        {touched.itemName && errors.itemName && (
                                                            <small className="text-danger form-text">{errors.itemName}</small>
                                                        )}
                                                    </Col>

                                                    :
                                                    <Col xs={12} sm={12} md={4} lg={4} xl={4} xxl={4}>
                                                        <label htmlFor="itemName">
                                                            <b> Item Name :</b><span className="text-danger">*</span>
                                                        </label>
                                                        <Field
                                                            type="text"
                                                            name="itemName"
                                                            value={values?.itemName || ""}
                                                            className="form-control"
                                                            onChange={(e) => {
                                                                handleChange(e);
                                                            }}
                                                        />
                                                        {touched.itemName && errors.itemName && (
                                                            <small className="text-danger form-text">
                                                                {errors.itemName}
                                                            </small>
                                                        )}
                                                    </Col>
                                                }
                                                <Col xs={12} sm={12} md={4} lg={4} xl={4} xxl={4}>
                                                    <label htmlFor="itemNo">
                                                        <b> Item No :</b><span className="text-danger">*</span>
                                                    </label>
                                                    <Field
                                                        type="text"
                                                        name="itemNo"
                                                        value={values?.itemNo}
                                                        className="form-control"
                                                        // maxLength={10}
                                                        onChange={(e) => {
                                                            handleChange(e);

                                                        }}
                                                    />
                                                    {touched.itemNo && errors.itemNo && (
                                                        <small className="text-danger form-text">
                                                            {errors.itemNo}
                                                        </small>
                                                    )}
                                                </Col>

                                            </Row>

                                            <Row className='m-3'>
                                                <Col xs={12} sm={12} md={4} lg={4} xl={4} xxl={4}>
                                                    <label htmlFor="itemDesc">
                                                        <b> Item Desc :</b><span className="text-danger">*</span>
                                                    </label>
                                                    <Field
                                                        type="text"
                                                        name="itemDesc"
                                                        value={values?.itemDesc}
                                                        className="form-control"
                                                        // maxLength={10}
                                                        onChange={(e) => {
                                                            handleChange(e);
                                                        }}
                                                    />
                                                    {touched.itemDesc && errors.itemDesc && (
                                                        <small className="text-danger form-text">
                                                            {errors.itemDesc}
                                                        </small>
                                                    )}
                                                </Col>
                                            </Row>

                                            <Row>
                                                <Col xs={12} sm={12} md={8} lg={8} xl={8} xxl={8}>
                                                </Col>

                                                <Col xs={12} sm={12} md={4} lg={4} xl={4} xxl={4} className='justify content- items-end'>
                                                    <Button type='submit'>{values?.isEdit ? "Update " : "Save "}</Button> &nbsp; &nbsp;
                                                    <Button type='button' variant='warning' onClick={() => {
                                                        setshowModal(false)
                                                        setShowItemIdTextField(false)
                                                        setShowItemNameTextField(false)
                                                    }}>Cancel</Button>
                                                </Col>
                                            </Row>
                                        </form>
                                    )}
                                </Formik>


                            </Container>
                        </Modal.Body>
                    </Modal>



                </Container>
            </div>
        </>
    )
}

export default ItemOneItemAddingMaster
