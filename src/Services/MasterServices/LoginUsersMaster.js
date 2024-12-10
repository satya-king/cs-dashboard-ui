import { Field, Formik } from 'formik';
import React, { useEffect, useState } from 'react';
import { Button, Col, Container, Modal, Row, Form } from "react-bootstrap";
import { BiPlusCircle } from 'react-icons/bi';
import * as Yup from 'yup';
import masterService from '../CommonServices/masterService';
import { EDIT_ICON, OnlyNumbers, REMOVE_ICON, isValidMobile, isValidNumberWithZero, showNotification } from '../CommonServices/commonFunctions';
import ConfirmationModal from '../CommonServices/ConfirmationDialog';
import REGTable from '../Tables/RegularTable';
import StickyRowTopStrip from '../../Components/utils/StickyRowTopStrip';
import FormHeader from '../../Components/Header/FormHeader';
import { FiFilter } from 'react-icons/fi';


const LoginUsersMaster = (props) => {
    const [loginUserMasterData, setLoginUserMasterData] = useState([]);
    const [roleMasterData, setRoleMaster] = useState([]);
    const [departments, setDepartments] = useState([]);
    const [show, setShow] = useState(false);
    const [showModal, setshowModal] = useState(false);
    const [cancelIndex, setCancelIndex] = useState('')
    const [row, setRow] = useState('')
    const [dept, setDept] = useState(0);
    const [roleDataForFilter, setRoleDataForFilter] = useState('all');
    const [filteredData, setFilteredData] = useState([]);
    const deptCode = localStorage.getItem("deptCode")

    const [initialValues, setInitialValues] = useState({
        loginUserId: '',
        loginUserName: '',
        officerName: '',
        districtCode: '',
        deptCode: '',
        roleId: '',
        mobile: '',
        isEdit: false,
    });

    const columns = [
        {

            Header: 'Sl.No',
            width: "5%",
            accessor: (originalRow, i) => <> {i + 1}</>,
            Cell: ({ cell: { value } }) => (
                <div style={{ textAlign: "center",   }}>
                    <span style={{  alignItems: "center",  }}> {value}  </span>
                </div>),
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
            Header: () => <div style={{ textAlign: "left" }}>Login User Name</div>,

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
            id: "Mobile",
            Header: () => <div style={{ textAlign: "left" }}>Mobile </div>,

            Footer: "",
            accessor: (originalRow, index) => originalRow?.mobile,
            Cell: ({ cell: { value } }) => (
                <div style={{ textAlign: "center", }}>{value}</div>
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
                    {/* <REMOVE_ICON size="20" className="text-danger" onClick={() => {
                        setRow(originalRow)
                        setCancelIndex(index)
                        setShow(true)
                    }} /> */}
                </div>
            ),
            button: true,
        },
    ];


    const sortData = (role) => {
        if (role == 'all') {
          setFilteredData(loginUserMasterData)
        }
        else {
            setFilteredData(loginUserMasterData?.filter(x => x.roleId == role))
        }
    }



    const getLoginUserMaster = () => {
        masterService.getLoginUserMaster().then((res) => {
            setLoginUserMasterData(res?.data);
            setFilteredData(res?.data)
        });
    };
    const getRoleMaster = () => {
        masterService.getRoleMaster().then((res) => {
            setRoleMaster(res?.data);
        });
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
    const getDeptNameById = (id) => {
        return departments?.filter(x => x?.deptId == id)[0]?.descriptionLong || 0
    }
    const getRoleNameById = (id) => {
        return roleMasterData?.filter(x => x?.roleId == id)[0]?.roleName || 0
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
            mobile: '',
            isEdit: false,
        });
        setshowModal(true);
    };



    useEffect(() => {
        getLoginUserMaster();
        getRoleMaster();
        getDeptListMaster();
    }, []);

    const onClickSaveData = (values) => {
        let formData = { ...values }
        if (values?.districtCode == "") {
            formData["districtCode"] = 0
        }
        if (values?.deptCode == "") {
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
            let formData2 = {}
            formData2["userName"] = values?.loginUserId
            if (values?.loginUserId != "") {
                masterService.keyClockCreateUser(formData2).then(res => {
                    if (res?.data === 'success') {
                        showNotification('success', "User Created Successfully")
                    }
                    else {
                        showNotification("error", "User failed to Create")
                    }
                })
            }
            else {
                showNotification('warning', "Please Enter User Id")
            }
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
            mobile: originalRow?.mobile,
            isEdit: true,
        });
        setshowModal(true);
    };



    const onClickDeleteData = () => {
        setShow(false)
        masterService.DeleteLoginUserMaster(row?.userSerialNo).then(res => {
            if (res?.data?.status === 'success') {
                showNotification("success", res.data.message)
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
            <Container fluid className='outer-page-content-container-big-large-withoutstyle'>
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
                <Row className="mb-2">

                    <Col xs={12} sm={12} md={6} lg={12} xl={12} xxl={12} className='mt-4 d-flex justify-content-end'>
                        <label className='mt-2 fw-6'> <FiFilter size={18} />&nbsp;&nbsp;Role:</label>
                        <div className='mx-2'>
                            <select className={"form-control"} value={roleDataForFilter}
                                onChange={
                                    (e) => {
                                        sortData(e.target.value)
                                        setRoleDataForFilter(e.target.value)
                                    }
                                }>
                                <option value="">Select</option>
                                <option value="all">All</option>
                                {roleMasterData?.map((option, i) => (
                                    <option key={i} value={option?.roleId}>{option?.roleName}</option>
                                ))}
                            </select >
                        </div>

                      

                    </Col>
                </Row>
                {filteredData?.length > 0 &&
                    <Row className="mt-2">
                        <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                            <REGTable
                                columns={columns}
                                data={filteredData}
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
                                    mobile: Yup.string().nullable().required("  Mobile is required").min(10, 'Mobile Number Must be exactly 10 digits').max(10, 'Mobile Number Must be exactly 10 digits'),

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

                                                    disabled={values?.isEdit}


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
                                                    Login User Name:<span className="text-danger">*</span>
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
                                                </label>
                                                <Field
                                                    type="text"
                                                    name="districtCode"
                                                    value={values?.districtCode}
                                                    className="form-control"
                                                    onChange={(e) => {
                                                        if (isValidNumberWithZero(e?.target?.value)) {
                                                            handleChange(e)
                                                        }

                                                    }}
                                                />
                                                {touched.districtCode && errors.districtCode && (
                                                    <small className="text-danger form-text">
                                                        {errors.districtCode}
                                                    </small>
                                                )}
                                            </Col>
                                            <Col xs={12} sm={12} md={4} lg={4} xl={4} xxl={4}>
                                                <label className="" htmlFor="filter2"> Department : </label>
                                                <Field
                                                    name={`deptCode`}
                                                    className='form-control'
                                                    value={values?.deptCode}
                                                >
                                                    {({ field, form }) => (
                                                        <Form.Select
                                                            {...field} name='deptCode' className='form-control'
                                                            disabled={departments.length == 0}
                                                            onChange={(e) => {
                                                                setFieldValue(e.target.name, e.target.value);
                                                            }}
                                                        >

                                                            <option value=''>--select--</option>
                                                            {
                                                                departments.map(x => <> <option value={x?.deptId}>{x?.descriptionLong}</option>
                                                                </>)
                                                            }
                                                        </Form.Select>
                                                    )}
                                                </Field>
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
                                        <Row className='m-3'>
                                            <Col xs={12} sm={12} md={12} lg={4} xl={4} xxl={4} >
                                                <label className='' htmlFor='mobile'>Officer Mobile :<span className='text-danger'>*</span></label>
                                                <Field
                                                    type='text'
                                                    name='mobile'
                                                    maxLength={10}
                                                    value={values?.mobile}
                                                    className='form-control'
                                                    onChange={(e) => {
                                                        if (OnlyNumbers(e.target.value)) {
                                                            handleChange(e)
                                                        }
                                                    }}
                                                    onBlur={(e) => {
                                                        if (isValidMobile(e?.target?.value)) {
                                                            handleChange(e)
                                                        } else {
                                                            showNotification("error", "Enter valid Mobile Number")
                                                            setFieldValue("mobile", "")
                                                        }
                                                    }}
                                                />
                                                {touched.mobile && errors.mobile && <small className='text-danger form-text'>{errors.mobile}</small>}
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
