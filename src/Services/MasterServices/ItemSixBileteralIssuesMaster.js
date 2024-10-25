import { Field, Formik } from 'formik';
import React, { useEffect, useState } from 'react';
import { Button, Col, Container, Form, Modal, Row } from 'react-bootstrap';
import { BiPlusCircle } from 'react-icons/bi';
import * as Yup from 'yup';
import masterService from '../CommonServices/masterService';
import StickyRowTopStrip from '../../Components/utils/StickyRowTopStrip';
import { DELETE_ICON, DETAILS_OF_WORK_LENGTH, DeleteConfirmationPopupWithIcon, EDIT_ICON, OnlyNumbers, isValidNameWithSpecialCharacters, isValidNumberWithZero, remaininCharacters, showNotification } from '../CommonServices/commonFunctions';
import FormHeader from '../../Components/Header/FormHeader';
import REGTable from '../Tables/RegularTable';

const ItemSixBileteralIssuesMaster = (props) => {
    const [bileteralIssuesList, setBileteralIssuesList] = useState([]);
    const [showModal, setshowModal] = useState(false);
    const [csTxIdData, setCsTxnId] = useState("");
    const [deptListForItemSixMst, setDeptListForItemSixMst] = useState([])

    const [initialValues, setInitialValues] = useState({
        isEdit: false,
        deptId: '',
        summary: '',
        issue: '',
        nextSteps: '',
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
            id: "Department",
            Header: () => <div style={{ textAlign: "center" }}>Department</div>,
            Footer: '',
            accessor: (originalRow, index) => originalRow?.deptId,
            Cell: ({ cell: { value } }) => (< div style={{ textAlign: "left" }}>{getDeptNameById(value)}</div>)
        },
        {
            id: "Issue",
            Header: () => <div style={{ textAlign: "center" }}>Issue</div>,
            Footer: '',
            accessor: (originalRow, index) => originalRow?.issue,
            Cell: ({ cell: { value } }) => (< div style={{ textAlign: "left" }}>{value}</div>)
        },
        {
            id: "Summary",
            Header: () => <div style={{ textAlign: "left" }}>Summary</div>,
            Footer: '',
            accessor: (originalRow, index) => originalRow?.summary,
            Cell: ({ cell: { value } }) => (< div style={{ textAlign: "left" }}>{value}</div>)
        },

        {
            id: "Next Steps",
            Header: () => <div style={{ textAlign: "left" }}>Next Steps</div>,
            Footer: '',
            accessor: (originalRow, index) => originalRow?.nextSteps,
            Cell: ({ cell: { value } }) => (< div style={{ textAlign: "left" }}>{value}</div>)
        },

        {
            id: 'Action',
            Header: () => (<div style={{ textAlign: "center" }}>Action</div>),
            accessor: (originalRow, index) =>
                <div style={{ textAlign: "center" }}>

                    <EDIT_ICON size="20" className="text-primary" onClick={() => { onEditClick(originalRow) 
                        setCsTxnId(originalRow?.csTxnId)
                        console.log("Alli++++++++++++++++++++===",originalRow?.csTxnId)
                    }} />
                    <DeleteConfirmationPopupWithIcon component={<><DELETE_ICON size="20" className="text-danger" /></>} confirm={() => {
                        onClickDeleteData(originalRow?.csTxnId)


                    }} />

                </div>,
            button: true,
        }
    ]

    const getBileteralIssuesList = () => {
        masterService.getBileratalIssuesItemSixMst().then(res => {
            setBileteralIssuesList(res?.data)
        })
    }

    const getDeptListForItemSixMst = () => {
        masterService.getDeptListMaster().then(res => {
            setDeptListForItemSixMst(res?.data)
        })
    }
    const getDeptNameById = (id) => {
        return deptListForItemSixMst?.filter(x =>  x?.deptId == id)[0]?.descriptionLong || 0
    }
    useEffect(() => {
        getBileteralIssuesList();
        getDeptListForItemSixMst();
    }, [])

    const OnClickSave = (values) => {
        if (values?.isEdit) {
            console.log("AlliEdit-----------------",csTxIdData)
            masterService.updateBileratalIssuesItemSixMst(csTxIdData, values).then(res => {
                if (res?.data?.status === 'success') {
                    showNotification('success', res?.data?.message)
                    getBileteralIssuesList();
                    setshowModal(false)
                }
                else if (res?.data?.status === 'error') {
                    showNotification("error", res?.data?.message)
                }
            })
        }
        else {
            masterService.saveBileratalIssuesItemSixMst(values).then(res => {
                if (res?.data?.status === 'success') {
                    showNotification('success', res?.data?.message)
                    getBileteralIssuesList();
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
            deptId: '',
            summary: '',
            issue: '',
            nextSteps: '',
            isEdit: false,

        })
        setshowModal(true);
    }

    const onEditClick = (originalRow) => {
        setInitialValues({
            ...initialValues,
            deptId: originalRow?.deptId,
            summary: originalRow?.summary,
            issue: originalRow?.issue,
            nextSteps: originalRow?.nextSteps,
            isEdit: true,

        })
        setshowModal(true)
    }

    const onClickDeleteData = (csTxId) => {
        masterService.deleteBileratalIssuesItemSixMst(csTxId).then(res => {
            if (res?.data?.status === 'success') {
                showNotification("success", res.data.message)
                getBileteralIssuesList();
            }
            else {
                showNotification("error", res.data.message)
            }
        })
    }

    return (
        <>
            <div>
                <FormHeader formHeading=""></FormHeader>
                <Container fluid className='outer-page-content-container-big-large-withoutstyle'>
                    <Row className='mb-4'>
                        <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12} className="page-titlespacing mb-0 ">
                            <div className="inner-herbpage-service-title-menu m-0">
                                <h1 className=''>Follow-up action on Bilateral Issues with Telangana Master</h1>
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
                                    data={bileteralIssuesList}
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
                                            deptId: Yup.number().nullable().required("Required"),
                                            issue: Yup.string().nullable().required("Required"),
                                            summary: Yup.string().nullable().required('Required'),
                                            nextSteps: Yup.string().nullable().required("Required"),
                                        })}

                                    onSubmit={(values, { resetForm }) => {

                                        OnClickSave(values);
                                    }}
                                >
                                    {({ errors, handleSubmit, touched, values, setFieldValue, handleChange, setValues }) => (
                                        <form noValidate onSubmit={handleSubmit}
                                        >
                                            <Row className='m-3'>
                                                <Col xs={12} sm={12} md={4} lg={4} xl={4} xxl={4}>
                                                    <label htmlFor="deptId"><b>Department:</b> <span className="text-danger">*</span></label>
                                                    <Field name="deptId">
                                                        {({ field, form }) => (
                                                            <Form.Select
                                                                {...field}
                                                                onChange={(e) => {
                                                                    const { name, value } = e.target
                                                                    handleChange(e)
                                                                }}
                                                            >
                                                                <option value="">Select</option>
                                                                {deptListForItemSixMst?.map((option, i) => (
                                                                    <option key={i} value={option?.deptId}>{option?.descriptionLong}</option>
                                                                ))}
                                                            </Form.Select>
                                                        )}
                                                    </Field>
                                                    {touched.deptId && errors.deptId && <small className="text-danger form-text">{errors.deptId}</small>}

                                                </Col>
                                            </Row>
                                            <Row className='m-3'>
                                                <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                                                    <label><b>Issue{remaininCharacters(DETAILS_OF_WORK_LENGTH, values?.issue)} :</b><span className="text-danger">*</span></label>
                                                    <Field as="textarea" name="issue" value={values?.issue}
                                                        className="form-control" maxLength={DETAILS_OF_WORK_LENGTH} />
                                                    {touched.issue && errors.issue && <small className="text-danger form-text">
                                                        {errors.issue}</small>}
                                                </Col>
                                            </Row>
                                            <Row className='m-3'>
                                                <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                                                    <label><b>Summary{remaininCharacters(DETAILS_OF_WORK_LENGTH, values?.summary)} :</b><span className="text-danger">*</span></label>
                                                    <Field as="textarea" name="summary" value={values?.summary}
                                                        className="form-control" maxLength={DETAILS_OF_WORK_LENGTH} />
                                                    {touched.summary && errors.summary && <small className="text-danger form-text">
                                                        {errors.summary}</small>}
                                                </Col>
                                            </Row>
                                            <Row className='m-3'>
                                                <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                                                    <label><b>Next Steps{remaininCharacters(DETAILS_OF_WORK_LENGTH, values?.nextSteps)} :</b><span className="text-danger">*</span></label>
                                                    <Field as="textarea" name="nextSteps" value={values?.nextSteps}
                                                        className="form-control" maxLength={DETAILS_OF_WORK_LENGTH} />
                                                    {touched.nextSteps && errors.nextSteps && <small className="text-danger form-text">
                                                        {errors.nextSteps}</small>}
                                                </Col>
                                            </Row>


                                            <Row>
                                                <Col xs={12} sm={12} md={8} lg={8} xl={8} xxl={8}>
                                                </Col>

                                                <Col xs={12} sm={12} md={4} lg={4} xl={4} xxl={4} className='justify content- items-end'>
                                                    <Button type='submit'>{values?.isEdit ? "Update " : "Save "}</Button> &nbsp; &nbsp;
                                                    <Button type='button' variant='warning' onClick={() => { setshowModal(false) }}>Cancel</Button>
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

export default ItemSixBileteralIssuesMaster
