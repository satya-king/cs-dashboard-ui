import { Field, Formik } from 'formik';
import React, { useEffect, useState } from 'react';
import { Button, Col, Container, Modal, Row } from "react-bootstrap";
import { BiPlusCircle } from 'react-icons/bi';
import * as Yup from 'yup';
import FormHeader from '../../Components/Header/FormHeader';
import StickyRowTopStrip from '../../Components/utils/StickyRowTopStrip';
import { EDIT_ICON, REMOVE_ICON, isValidNumberWithZero, showNotification } from '../CommonServices/commonFunctions';
import ConfirmationModal from '../CommonServices/ConfirmationDialog';
import masterService from '../CommonServices/masterService';
import REGTable from '../Tables/RegularTable';



const RoleMaster = (props) => {
    const [roleMasterData, setRoleMasterData] = useState([]);
    const [show, setShow] = useState(false);
    const [showModal, setshowModal] = useState(false);
    const [cancelIndex, setCancelIndex] = useState('')
    const [row, setRow] = useState('')
    const [roleMaxId, setroleMaxId] = useState();

    const [initialValues, setInitialValues] = useState({
        roleId: roleMaxId,
        displayOrder: roleMaxId,
        roleName: "",
        isEdit: false,
    });

    const columns = [
        {
            id: "S.No",
            Header: () => <div style={{ textAlign: "left" }}>S.No</div>,

            Footer: "",
            accessor: (originalRow, index) => index + 1,
            Cell: ({ cell: { value } }) => (
                <div style={{ textAlign: "left" }}>{value}</div>
            ),
        },
        {
            id: "Role Id",
            Header: () => <div style={{ textAlign: "left" }}>Role Id</div>,

            Footer: "",
            accessor: (originalRow, index) => originalRow?.roleId,
            Cell: ({ cell: { value } }) => (
                <div style={{ textAlign: "left" }}>{value}</div>
            ),
        },

        {
            id: "Role Name",
            Header: () => <div style={{ textAlign: "left" }}>Role Name</div>,

            Footer: "",
            accessor: (originalRow, index) => originalRow?.roleName,
            Cell: ({ cell: { value } }) => (
                <div style={{ textAlign: "left" }}>{value}</div>
            ),
        },


        {
            id: "Dispaly Order",
            Header: () => <div style={{ textAlign: "left" }}>Dispaly Order</div>,

            Footer: "",
            accessor: (originalRow, index) => originalRow?.displayOrder,
            Cell: ({ cell: { value } }) => (
                <div style={{ textAlign: "left", }}>{value}</div>
            ),
        },


        {
            id: "Action",
            Header: () => <div style={{ textAlign: "left" }}>Action</div>,

            accessor: (originalRow, index) => (
                <div style={{ textAlign: "left" }}>
                    <EDIT_ICON
                        size="20"
                        className="text-primary"
                        onClick={() => {
                            onClickEditData(originalRow);
                        }}
                    />
                    <REMOVE_ICON size="20" className="text-danger" onClick={() => {
                        setRow(originalRow)
                        setCancelIndex(index)
                        setShow(true)
                    }} />
                </div>
            ),
            button: true,
        },
    ];

    const getRoleMst = () => {
        masterService.getRoleMaster().then((res) => {
            setRoleMasterData(res?.data);
        });
    };
    const getRoleId = () => {
        masterService.getRoleMaxId().then((res) => {
            setroleMaxId(res?.data);
        });
    };
    const onAddClick = (originalRow) => {
        getRoleId();
        setInitialValues({
            ...initialValues,
            roleId: roleMaxId,
            displayOrder: roleMaxId,
            roleName: '',
            orgType: '',
            isEdit: false,
        });
        setshowModal(true);
    };

    useEffect(() => {
        getRoleMst();
        getRoleId();
    }, []);

    const onClickSaveData = (values) => {
        let formData = {};
        formData["roleId"] = values?.roleId;
        formData["displayOrder"] = values?.displayOrder;
        formData["roleName"] = values?.roleName;
        formData["orgType"] = values?.orgType;
        if (values?.isEdit) {
            masterService.UpdateRoleMaster(values?.roleId, formData,).then((res) => {
                if (res?.data?.status === "success") {
                    showNotification("success", res?.data?.message);
                    getRoleMst();
                    setshowModal(false);
                } else {
                    showNotification("warning", res?.data?.message);
                }
            });
        }
        else {
            masterService.SaveRoleMaster(formData).then((res) => {
                if (res?.data?.status === "success") {
                    showNotification("success", res?.data?.message);
                    getRoleMst();
                    getRoleId();
                    setshowModal(false);
                } else {
                    showNotification("warning", res?.data?.message);
                }
            });
        }





    };

    const onClickEditData = (originalRow) => {
        setInitialValues({
            ...initialValues,
            roleId: originalRow?.roleId,
            displayOrder: originalRow?.displayOrder,
            roleName: originalRow?.roleName,
            orgType: originalRow?.orgType,
            isEdit: true,
        });
        setshowModal(true);
    };



    const onClickDeleteData = () => {
        setShow(false)
        let array = [...roleMasterData];
        masterService.DeleteRoleMaster(row?.roleId).then(res => {
            if (res?.data?.status === 'success') {
                showNotification("success", res.data.message)
                array.splice(cancelIndex, 1);
                setRoleMasterData(array)
                getRoleMst()


            }
            else {
                showNotification("error", res.data.message)
            }
        })
    }



    return (
        <>
            <FormHeader formHeading=""></FormHeader>
            <Container fluid className='outer-page-content-container-big-large-withoutstyle'>
                    <Row className='mb-4'>
                        <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12} className="page-titlespacing mb-0 ">
                            <div className="inner-herbpage-service-title-menu m-0">
                                <h1 className=''>Role Master</h1>
                            </div>
                        </Col>
                    </Row>
                </Container>
            <Container className="outer-page-content-container-big-large ">
                <StickyRowTopStrip />

                <Row className="m-2  mb-2">
                    <Col xs={12} sm={12} md={6} lg={6} xl={6} xxl={6}>
                        <p style={{ color: 'red' }}><b>Note :</b> Adding new roles</p>
                    </Col>
                    <Col xs={12} sm={12} md={4} lg={6} xl={6} xxl={6} style={{ textAlign: 'right' }} >
                        <Button size='sm' variant="primary" onClick={() => {
                            onAddClick()
                        }}> <BiPlusCircle />Add </Button>&nbsp;
                    </Col>
                </Row>
                <Row className="mt-2">

                    <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                        <REGTable
                            columns={columns}
                            data={roleMasterData}
                            pagination={true}
                            paginationPerPage="10"
                            persistTableHead={true}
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
                            {initialValues?.isEdit === true ? "Edit Role" : "Add Role"}
                        </Modal.Title>
                    </Modal.Header>
                    <Modal.Body>
                        <Container>
                            <Formik
                                initialValues={initialValues}
                                enableReinitialize={true}
                                validationSchema={Yup.object().shape({
                                    roleId: Yup.number().nullable().required("Required"),
                                    displayOrder: Yup.string().nullable().required("Required"),
                                    roleName: Yup.string().nullable().required("Required"),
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
                                        <Row className="m-3">
                                            <Col xs={12} sm={12} md={4} lg={4} xl={4} xxl={4}>
                                                <label htmlFor="roleId">
                                                    Role Id:<span className="text-danger">*</span>
                                                </label>
                                                <Field
                                                    type="text"
                                                    name="roleId"
                                                    value={values?.roleId}
                                                    className="form-control"
                                                    // maxLength={10}
                                                    // disabled={values?.isEdit}
                                                    disabled

                                                    onChange={(e) => {
                                                        if (isValidNumberWithZero(e.target.value)) {
                                                            handleChange(e)
                                                        }
                                                    }}
                                                />
                                                {touched.roleId && errors.roleId && (
                                                    <small className="text-danger form-text">
                                                        {errors.roleId}
                                                    </small>
                                                )}
                                            </Col>
                                            <Col xs={12} sm={12} md={4} lg={4} xl={4} xxl={4}>
                                                <label htmlFor="roleName">
                                                    Role Name:<span className="text-danger">*</span>
                                                </label>
                                                <Field
                                                    type="text"
                                                    name="roleName"
                                                    value={values?.roleName}
                                                    className="form-control"
                                                    // maxLength={10}
                                                    onChange={(e) => {
                                                        handleChange(e);
                                                    }}
                                                />
                                                {touched.roleName && errors.roleName && (
                                                    <small className="text-danger form-text">
                                                        {errors.roleName}
                                                    </small>
                                                )}
                                            </Col>
                                            <Col xs={12} sm={12} md={4} lg={4} xl={4} xxl={4}>
                                                <label htmlFor="displayOrder">
                                                    Display order:<span className="text-danger">*</span>
                                                </label>
                                                <Field
                                                    type="text"
                                                    name="displayOrder"
                                                    value={values?.displayOrder}
                                                    className="form-control"
                                                    maxLength={5}
                                                    onChange={(e) => {
                                                        if (isValidNumberWithZero(e.target.value)) {
                                                            handleChange(e)
                                                        }
                                                    }}
                                                />
                                                {touched.displayOrder && errors.displayOrder && (
                                                    <small className="text-danger form-text">
                                                        {errors.displayOrder}
                                                    </small>
                                                )}
                                            </Col>
                                        </Row>
                                        <Row className="m-3">



                                            <Col xs={12} sm={12} 
                                            md={3} lg={3} xl={3} xxl={3} className="m-3">
                                                <Button type="submit">
                                                    {values?.isEdit ? "Update " : 
                                                    "Save "}
                                                </Button>
                                                &nbsp; &nbsp; &nbsp;
                                                <Button
                                                    type="button"
                                                    variant="warning"
                                                    onClick={() =>
                                                         {
                                                        setshowModal(false);
                                                    }}
                                                >
                                                    Cancel </Button>
                                               
                                            </Col>
                                        </Row> </form>
                                   
                                )}
                            </Formik>
                        </Container>
                    </Modal.Body> </Modal>
               

            </Container>
            <ConfirmationModal show={show}
             message="Are you sure want to proceed?" 
             cancel={() => setShow(false)}
                confirm={() => {
                    onClickDeleteData()
                }} />
           






            <Row style={{ marginBottom: '1em' }}
            ></Row>  </>


      

    )
}
export default RoleMaster;
