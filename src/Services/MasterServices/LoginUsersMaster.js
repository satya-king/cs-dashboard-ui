import { Field, Formik } from 'formik';
import React, { useEffect, useState } from 'react';
import { Button, Col, Container, Modal, Row,Form } from "react-bootstrap";
import { BiPlusCircle } from 'react-icons/bi';
import * as Yup from 'yup';
import masterService from '../CommonServices/masterService';
import { EDIT_ICON, REMOVE_ICON, isValidNumberWithZero, showNotification } from '../CommonServices/commonFunctions';
import ConfirmationModal from '../CommonServices/ConfirmationDialog';
import REGTable from '../Tables/RegularTable';
import StickyRowTopStrip from '../../Components/utils/StickyRowTopStrip';
import FormHeader from '../../Components/Header/FormHeader';


const LoginUsersMaster = (props) => {
    const [loginUserMasterData, setLoginUserMasterData] = useState([]);
    const [roleMasterData, setRoleMaster] = useState([]);
    const [deptMasterData, setDeptMasterDaa] = useState([]);
    const [show, setShow] = useState(false);
    const [showModal, setshowModal] = useState(false);
    const [cancelIndex, setCancelIndex] = useState('')
    const [row, setRow] = useState('')

    const [initialValues, setInitialValues] = useState({
        loginUserId: '',
        loginUserName: '',
        officerName: '',
        districtCode: '',
        deptCode: '',
        roleId: '',
        isEdit: false,
    });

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
            id: "Login User Id",
            Header: () => <div style={{ textAlign: "left" }}> User Id</div>,

            Footer: "",
            accessor: (originalRow, index) => originalRow?.loginUserId,
            Cell: ({ cell: { value } }) => (
                <div style={{ textAlign: "left" }}>{value}</div>
            ),
        },
        {
            id: "Login User Name",
            Header: () => <div style={{ textAlign: "left" }}> User Name</div>,

            Footer: "",
            accessor: (originalRow, index) => originalRow?.loginUserName,
            Cell: ({ cell: { value } }) => (
                <div style={{ textAlign: "left" }}>{value}</div>
            ),
        },

        {
            id: "Officer Name",
            Header: () => <div style={{ textAlign: "left" }}>Officer Name</div>,

            Footer: "",
            accessor: (originalRow, index) => originalRow?.officerName,
            Cell: ({ cell: { value } }) => (
                <div style={{ textAlign: "left" }}>{value}</div>
            ),
        },
        {
            id: "District Code",
            Header: () => <div style={{ textAlign: "center" }}>District Code</div>,

            Footer: "",
            accessor: (originalRow, index) => originalRow?.districtCode,
            Cell: ({ cell: { value } }) => (
                <div style={{ textAlign: "center" }}>{value}</div>
            ),
        },
        // {
        //     id: "Dept Code",
        //     Header: () => <div style={{ textAlign: "center" }}>Dept Code</div>,

        //     Footer: "",
        //     accessor: (originalRow, index) => originalRow?.deptCode,
        //     Cell: ({ cell: { value } }) => (
        //         <div style={{ textAlign: "center" }}>{value}</div>
        //     ),
        // },
        {
            id: "Department",
            Header: () => <div style={{ textAlign: "left" }}>Department</div>,
            Footer: '',
            accessor: (originalRow, index) => originalRow?.deptCode,
            Cell: ({ cell: { value } }) => (< div style={{ textAlign: "left" }}>{getDeptNameById(value)}</div>)
        },

        {
            id: "Role ",
            Header: () => <div style={{ textAlign: "left" }}>Role </div>,

            Footer: "",
            accessor: (originalRow, index) => originalRow?.roleId,
            Cell: ({ cell: { value } }) => (
                <div style={{ textAlign: "left", }}>{getRoleNameById(value)}</div>
            ),
        },

        {
            id: "Action",
            Header: () => <div style={{ textAlign: "center" }}>Action</div>,

            accessor: (originalRow, index) => (
                <div style={{ textAlign: "center" }}>
                    <EDIT_ICON
                        size="20"
                        className="text-primary"
                        onClick={() => {
                            onClickEditData(originalRow);
                            setRow(originalRow)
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

    const getLoginUserMaster = () => {
        masterService.getLoginUserMaster().then((res) => {
            setLoginUserMasterData(res?.data);
        });
    };
    const getRoleMaster = () => {
        masterService.getRoleMaster().then((res) => {
            setRoleMaster(res?.data);
        });
    };
    const getBillDeptMaster = () => {
        masterService.getBillDeptMaster().then((res) => {
            setDeptMasterDaa(res?.data);
        });
    };

    const getDeptNameById = (id) => {
        return deptMasterData?.filter(x =>  x?.deptCode == id)[0]?.deptName || 0
    }
    const getRoleNameById = (id) => {
        return roleMasterData?.filter(x =>  x?.roleId == id)[0]?.roleName || 0
    }

    const onAddClick = (originalRow) => {
        setInitialValues({
            ...initialValues,
            loginUserId: '',
            loginUserName: '',
            officerName: '',
            districtCode: '',
            deptCode: '',
            roleId: '',
            isEdit: false,
        });
        setshowModal(true);
    };

    useEffect(() => {
        getLoginUserMaster();
        getRoleMaster();
        getBillDeptMaster();
    }, []);

    const onClickSaveData = (values) => {
        let formData = { ...values }
        if(values?.districtCode == ""){
            formData["districtCode"] = 0
        }
        if(values?.deptCode == ""){
            formData["deptCode"] = 0
        }
        if (values?.isEdit) {
            console.log("row-------------", row)
            masterService.UpdateLoginUserMaster(row?.userSerialNo, formData).then((res) => {
                if (res?.data?.status === "success") {
                    showNotification("success", res?.data?.message);
                    getLoginUserMaster();
                    setshowModal(false);
                } else {
                    showNotification("warning", res?.data?.message);
                }
            });
        }
        else {
            masterService.SaveLoginUserMaster(formData).then((res) => {
                if (res?.data?.status === "success") {
                    showNotification("success", res?.data?.message);
                    getLoginUserMaster();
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
            loginUserId: originalRow?.loginUserId,
            loginUserName: originalRow?.loginUserName,
            officerName: originalRow?.officerName,
            districtCode: originalRow?.districtCode,
            deptCode: originalRow?.deptCode,
            roleId: originalRow?.roleId,
            isEdit: true,
        });
        setshowModal(true);
    };



    const onClickDeleteData = () => {
        setShow(false)
        let array = [...loginUserMasterData];
        masterService.DeleteLoginUserMaster(row?.userSerialNo).then(res => {
            if (res?.data?.status === 'success') {
                showNotification("success", res.data.message)
                array.splice(cancelIndex, 1);
                setLoginUserMasterData(array)
                getLoginUserMaster()


            }
            else {
                showNotification("error", res.data.message)
            }
        })
    }



    return (
        <>
            <FormHeader formHeading=""></FormHeader>
            <Container className='outer-page-content-container-big-large-withoutstyle'>
                <Row className='mb-4'>
                    <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12} className="page-titlespacing mb-0 ">
                        <div className="inner-herbpage-service-title-menu m-0">
                            <h1 className=''>Login User Master</h1>
                        </div>
                    </Col>
                </Row>
            </Container>
            <Container className="outer-page-content-container-big-large ">
                <StickyRowTopStrip />

                <Row className="m-2  mb-2">
                    <Col xs={12} sm={12} md={6} lg={6} xl={6} xxl={6}>
                        <p style={{ color: 'red' }}><b>Note :</b> Adding Login Users</p>
                    </Col>
                    <Col xs={12} sm={12} md={4} lg={6} xl={6} xxl={6} style={{ textAlign: 'right' }} >
                        <Button size='sm' variant="primary" onClick={() => {
                            onAddClick()
                        }}> <BiPlusCircle />Add </Button>&nbsp;
                    </Col>
                </Row>
                {loginUserMasterData?.length > 0 &&
                    <Row className="mt-2">
                        <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                            <REGTable
                                columns={columns}
                                data={loginUserMasterData}
                                pagination={true}
                                paginationPerPage="10"
                                persistTableHead={true}
                            />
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
                            {initialValues?.isEdit === true ? "Edit Login Users" : "Add Login Users"}
                        </Modal.Title>
                    </Modal.Header>
                    <Modal.Body>
                        <Container>
                            <Formik
                                initialValues={initialValues}
                                enableReinitialize={true}
                                validationSchema={Yup.object().shape({
                                    loginUserId: Yup.string().nullable().required("Required"),
                                    loginUserName: Yup.string().nullable().required("Required"),
                                    officerName: Yup.string().nullable().required("Required"),
                                    // districtCode: Yup.number().nullable().required("Required"),
                                    // deptCode: Yup.string().nullable().required("Required"),
                                    roleId: Yup.number().nullable().required("Required"),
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
                                                <label htmlFor="loginUserId">
                                                     User Id:<span className="text-danger">*</span>
                                                </label>
                                                <Field
                                                    type="text"
                                                    name="loginUserId"
                                                    value={values?.loginUserId}
                                                    className="form-control"
                                                
                                                    // disabled={values?.isEdit}


                                                    onChange={(e) => {
                                                       
                                                            handleChange(e)
                                                    
                                                    }}
                                                />
                                                {touched.loginUserId && errors.loginUserId && (
                                                    <small className="text-danger form-text">
                                                        {errors.loginUserId}
                                                    </small>
                                                )}
                                            </Col>
                                            <Col xs={12} sm={12} md={4} lg={4} xl={4} xxl={4}>
                                                <label htmlFor="loginUserName">
                                                     User Name:<span className="text-danger">*</span>
                                                </label>
                                                <Field
                                                    type="text"
                                                    name="loginUserName"
                                                    value={values?.loginUserName}
                                                    className="form-control"
                                                 
                                                    onChange={(e) => {
                                                        handleChange(e);
                                                    }}
                                                />
                                                {touched.loginUserName && errors.loginUserName && (
                                                    <small className="text-danger form-text">
                                                        {errors.loginUserName}
                                                    </small>
                                                )}
                                            </Col>
                                            <Col xs={12} sm={12} md={4} lg={4} xl={4} xxl={4}>
                                                <label htmlFor="officerName">
                                                    Officer Name:<span className="text-danger">*</span>
                                                </label>
                                                <Field
                                                    type="text"
                                                    name="officerName"
                                                    value={values?.officerName}
                                                    className="form-control"
                                                    // maxLength={10}
                                                    onChange={(e) => {
                                                        handleChange(e);
                                                    }}
                                                />
                                                {touched.officerName && errors.officerName && (
                                                    <small className="text-danger form-text">
                                                        {errors.officerName}
                                                    </small>
                                                )}
                                            </Col>

                                        </Row>
                                        <Row className="m-3">

                                            <Col xs={12} sm={12} md={4} lg={4} xl={4} xxl={4}>
                                                <label htmlFor="districtCode">
                                                    District Code:
                                                    {/* <span className="text-danger">*</span> */}
                                                </label>
                                                <Field
                                                    type="text"
                                                    name="districtCode"
                                                    value={values?.districtCode}
                                                    className="form-control"
                                                    // maxLength={10}
                                                    onChange={(e) => {
                                                        handleChange(e);
                                                    }}
                                                />
                                                {touched.districtCode && errors.districtCode && (
                                                    <small className="text-danger form-text">
                                                        {errors.districtCode}
                                                    </small>
                                                )}
                                            </Col>
                                            <Col xs={12} sm={12} md={4} lg={4} xl={4} xxl={4}>
                                                <label htmlFor="deptCode">Department: 
                                                    {/* <span className="text-danger">*</span> */}
                                                    </label>
                                                <Field name="deptCode">
                                                    {({ field, form }) => (
                                                        <Form.Select
                                                            {...field}
                                                            onChange={(e) => {
                                                                const { name, value } = e.target
                                                                setShow(false)
                                                                handleChange(e)
                                                            }}
                                                        >
                                                            <option value="">Select</option>
                                                            {deptMasterData?.map((option, i) => (
                                                                <option key={i} value={option?.deptCode}>{option?.deptName}</option>
                                                            ))}
                                                        </Form.Select>
                                                    )}
                                                </Field>
                                                {touched.deptCode && errors.deptCode && <small className="text-danger form-text">{errors.deptCode}</small>}

                                            </Col>

                                            <Col xs={12} sm={12} md={4} lg={4} xl={4} xxl={4}>
                                                <label htmlFor="roleId">Role: <span className="text-danger">*</span></label>
                                                <Field name="roleId">
                                                    {({ field, form }) => (
                                                        <Form.Select
                                                            {...field}
                                                            onChange={(e) => {
                                                                const { name, value } = e.target
                                                                setShow(false)
                                                                handleChange(e)
                                                            }}
                                                        >
                                                            <option value="">Select</option>
                                                            {roleMasterData?.map((option, i) => (
                                                                <option key={i} value={option?.roleId}>{option?.roleName}</option>
                                                            ))}
                                                        </Form.Select>
                                                    )}
                                                </Field>
                                                {touched.roleId && errors.roleId && <small className="text-danger form-text">{errors.roleId}</small>}

                                            </Col>
                                        </Row>
                                        <Row>
                                            <Col xs={12} sm={12} md={3} lg={12} xl={12} xxl={12} className="d-flex justify-content-end" >
                                                <Button type="submit">
                                                    {values?.isEdit ? "Update " : "Save "}
                                                </Button>
                                                &nbsp; &nbsp; &nbsp;
                                                <Button
                                                    type="button"
                                                    variant="warning"
                                                    onClick={() => {
                                                        setshowModal(false);
                                                    }}
                                                >
                                                    Cancel
                                                </Button>
                                            </Col>
                                        </Row>
                                    </form>
                                )}
                            </Formik>
                        </Container>
                    </Modal.Body>
                </Modal>

            </Container >
            <ConfirmationModal show={show} message="Are you sure want to proceed?" cancel={() => setShow(false)}
                confirm={() => {
                    onClickDeleteData()
                }}
            />






            <Row style={{ marginBottom: '1em' }}></Row>


        </>

    )
}
export default LoginUsersMaster;
