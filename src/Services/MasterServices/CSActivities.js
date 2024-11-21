import { TimePicker } from "antd";
import 'antd/dist/reset.css';
import { Field, Formik } from "formik";
import moment from "moment";
import { useEffect, useState } from "react";
import { Button, Col, Container, Form, Modal, Row } from "react-bootstrap";
import { BsFillPlusCircleFill } from "react-icons/bs";
import { MdClose } from "react-icons/md";
import * as Yup from 'yup';
import FormHeader from "../../Components/Header/FormHeader";
import StickyRowTopStrip from "../../Components/utils/StickyRowTopStrip";
import { dateFormatWithoutTime, dateFormatWithoutTime2, DELETE_ICON, DeleteConfirmationPopupWithIcon, EDIT_ICON, PRINT_ICON, showNotification } from "../CommonServices/commonFunctions";
import masterService from "../CommonServices/masterService";
import REGTable from "../Tables/RegularTable";



const CSActivities = () => {
    const [annexureMaxId, setAnnexureMaxId] = useState('')
    const [selectedToDate, setSelectedToDate] = useState(null);
    const today = new Date().toISOString().split("T")[0];
    const [selectedFromDate, setSelectedFromDate] = useState(today);
    const [selectedDate, setSelectedDate] = useState(null);
    const [showModal, setShowModal] = useState(false)
    const [csActivityData, setCsActivityData] = useState([])
    const [minDate, setMinDate] = useState("");
    const [fromTimeData, setFromTime] = useState('');
    const [toTimeData, setToTime] = useState(null);
    const [onChangeToDate, setOnChangeToDate] = useState(false);
    const [meetingPlace, setMeetingPlace] = useState('')
    const [initialValues, setInitialValues] = useState(
        {
            csTxnId: '',
            activityDate: "",
            fromTime: '',
            //toTime: '',
            activityDetails: '',
            locationDetails: '',
            activityColor: 0,
            isEdit: false,
            others: '',
        }
    );
    const tableStyle = {}
    const headerStyle = { textAlign: "center" }

    const columns = [
        {
            Header: "Activity Date",
            width: "3%",
            accessor: (originalRow, index) => originalRow?.activityDate,
            Cell: ({ cell: { value } }) => (< div style={{ textAlign: "left" }}>{dateFormatWithoutTime(value)}</div>)
        },
        {
            Header: "From Time",
            width: "3%",
            accessor: "fromTime"
        },
        // {
        //     Header: "To Time",
        //     width: "3%",
        //     accessor: "toTime"
        // },
        {
            Header: "Activity Details",
            width: "18%",
            accessor: "activityDetails"
        },
        {
            Header: "Venue Details",
            width: "6%",
            accessor: (originalRow, index) => originalRow?.locationDetails === "Others" ? (originalRow?.locationDetails + "-" + originalRow?.locationDetailsOthers) : originalRow?.locationDetails,
            //Cell: ({ cell: { value } }) => (< div style={{ textAlign: "left" }}>{value}</div>)
        },
        {
            id: "Action",
            width: "3%",
            Header: () => <div style={{ textAlign: "center" }}>Action</div>,
            accessor: (originalRow, index) => (<div style={{ textAlign: "center" }}>
                <Button size="sm" variant="success" className="me-2">
                    <EDIT_ICON
                        onClick={() => {
                            onClickEditData(originalRow);
                        }}
                    />
                </Button>
                <Button size="sm" variant="danger">
                    <DeleteConfirmationPopupWithIcon component={<><DELETE_ICON /></>}
                        confirm={() => {
                            onClickDeleteData(originalRow)
                        }} />
                </Button>
            </div>
            ),
            button: true,
        },
        // {
        //     id: "Delete",
        //     width: "5%",
        //     Header: () => <div style={{ textAlign: "center" }}>Delete</div>,
        //     accessor: (originalRow, index) => (<div style={{ textAlign: "center" }}>
        //         <DeleteConfirmationPopupWithIcon component={<>
        //             <DELETE_ICON size="18" className="text-danger" /></>}
        //             confirm={() => {
        //                 onClickDeleteData(originalRow)
        //             }} />
        //     </div>
        //     ),
        //     button: true,
        // },
    ]

    const getCSaActivityData = () => {
        masterService.getCSActivitiesData(selectedFromDate, selectedToDate).then(res => {
            setCsActivityData(res?.data)
        })
    }
    const onClickSaveData = (values) => {

        let formData = new FormData();
        let dateObject = new Date(values?.activityDate);

        formData.append('activityDate', dateObject)
        formData.append(`fromTime`, values?.fromTime)
        formData.append(`toTime`, "")
        formData.append(`activityDetails`, values?.activityDetails)
        formData.append(`locationDetails`, values?.locationDetails)
        formData.append(`activityColor`, values?.activityColor)
        formData.append(`others`, values?.others)
        if (values?.isEdit) {
            masterService.updateCSActivitiesData(values?.csTxnId, formData).then((res) => {
                if (res?.data?.status === "success") {
                    showNotification("success", res?.data?.message);
                    getCSaActivityData();
                    setShowModal(false);
                } else {
                    showNotification("warning", res?.data?.message);
                }
            });
        }
        else {
            masterService.saveCSDA(formData).then((res) => {
                if (res?.data?.status === "success") {
                    showNotification("success", res?.data?.message);
                    getCSaActivityData();
                    setShowModal(false)
                } else {
                    showNotification("warning", res?.data?.message);
                }
            });
        }
    };

    const onClickEditData = (originalRow) => {
        console.log(" originalRow?.locationDetails", originalRow?.locationDetails)
        if (originalRow?.locationDetails === 'HCM Conf.. Hall, AP Sectt..' || originalRow?.locationDetails === 'Assembly Hall, Velagapudi' ||
            originalRow?.locationDetails === 'Cabinet Hall, AP Sectt..' || originalRow?.locationDetails === 'CS Chambers Hall, AP Sectt..' ||
            originalRow?.locationDetails === 'CS Conf.. Hall, AP Sectt..') {
            setMeetingPlace(originalRow?.locationDetails)

        }
        else {
            setMeetingPlace("Others")
        }



        let dateObject = dateFormatWithoutTime2(originalRow?.activityDate)
        console.log("dateObject", dateObject)
        console.log("dateObject4455", typeof (dateObject))
        setInitialValues({
            ...initialValues,
            csTxnId: originalRow?.csTxnId,
            activityDate: dateObject,
            fromTime: originalRow?.fromTime,
            //toTime: originalRow?.toTime,
            activityDetails: originalRow?.activityDetails,
            locationDetails: originalRow?.locationDetails,
            activityColor: originalRow?.activityColor,
            others: originalRow?.locationDetailsOthers,
            isEdit: true,
        });
        setShowModal(true);
    };

    const onClickDeleteData = (originalRow) => {
        console.log("originalRow?.activityDate", originalRow?.csTxnId)
        masterService.deleteCSActivitiesData(originalRow?.csTxnId).then(res => {
            if (res?.data?.status === "success") {
                showNotification("success", res?.data?.message);
                getCSaActivityData();
                setShowModal(false)
            } else {
                showNotification("warning", res?.data?.message);
            }
        })
    }

    useEffect(() => {
        getCSaActivityData();
        const today = new Date();
        const formattedDate = dateFormatWithoutTime2(today);
        console.log("formattedDate", formattedDate)
        console.log("formattedDate1123", typeof (formattedDate))
        setMinDate(formattedDate);
    }, [])

    const onChangeActivityFromDate = (activityDate) => {
        console.log("activityDate", typeof (activityDate), activityDate);
        setSelectedFromDate(activityDate);
    };

    const onChangeActivityToDate = (activityDate) => {
        console.log("activityDate", typeof (activityDate), activityDate);
        setSelectedToDate(activityDate);
    };
    const onChangeActivityDate = (activityDate) => {
        console.log("activityDate344", typeof (activityDate), activityDate);
        setSelectedDate(activityDate);
    };

    const onClickPrint = () => {
        masterService.getCSActivitiesDataPrint(selectedFromDate, selectedToDate).then(res => {
            if (res.data) {
                var a = document.createElement("a");
                document.body.appendChild(a);
                const blob = new Blob([res.data], {
                    type: "application/pdf",
                });
                const fileURL = URL.createObjectURL(blob);
                a.href = fileURL;
                a.target = '_blank';
                a.click();
            }
        })
    }

    const onAddClick = () => {

        setSelectedDate('')
        setInitialValues({
            ...initialValues,
            csTxnId: "",
            activityDate: "",
            fromTime: "",
            //toTime: "",
            activityDetails: "",
            locationDetails: "",
            activityOrder: "",
            activityColor: 0,
            others: "",
            isEdit: false,

        });
        setShowModal(true);
    }
    const onChange = (time, timeString) => {
        console.log(time, timeString);
    };


    return (
        <>
            <FormHeader />
            <Container fluid className='outer-page-content-container-big-large-withoutstyle'>
                <Row className='mb-4'>
                    <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12} className="page-titlespacing mb-0 ">
                        <div className="inner-herbpage-service-title-menu m-0">
                            <h1>Chief Secretary's Work Plan</h1>
                        </div>
                    </Col>
                </Row>
            </Container>

            <Container className="outer-page-content-container-big-large ">
                <StickyRowTopStrip />

                <Row className="mb-4">
                    <Col xs={12} sm={12} md={3} lg={3} xl={3} xxl={3}>
                        <label className='fw-6' htmlFor="activityDate"> Activity From Date : </label>
                        <input
                            name="activityDate"
                            type="date"
                            value={selectedFromDate}
                            className="form-control"
                            onChange={(e) => { onChangeActivityFromDate(e.target.value) }}
                        />
                    </Col>

                    <Col xs={12} sm={12} md={3} lg={3} xl={3} xxl={3} >
                        <label className='fw-6' htmlFor="activityDate"> Activity To Date : </label>
                        <input
                            name="activityDate"
                            type="date"
                            value={selectedToDate}
                            className="form-control"
                            onChange={(e) => {
                                onChangeActivityToDate(e.target.value);
                                setOnChangeToDate(true)
                            }}
                        />
                    </Col>

                    <Col xs={12} sm={12} md={2} lg={2} xl={2} xxl={2} style={{ textAlign: 'left', marginTop: '1.5em' }} >
                        <Button variant="success" onClick={() => { getCSaActivityData() }}>Get</Button>
                    </Col>

                    <Col xs={12} sm={12} md={4} lg={4} xl={4} xxl={4} className=" mt-4 d-flex justify-content-end">
                        <Button onClick={() => { onAddClick() }} variant='warning' className='me-2' >
                            <BsFillPlusCircleFill className='me-2 fs-6' />Add Activity Plan
                        </Button>
                        <Button onClick={() => { onClickPrint() }} className='btn btn-primary'>
                            <PRINT_ICON className='me-2 fs-6' />Print
                        </Button>
                    </Col>
                </Row>

                <>
                    <REGTable
                        columns={columns}
                        data={csActivityData}
                    />
                </>

            </Container>

            <Modal size="xl"
                aria-labelledby="contained-modal-title-vcenter"
                centered
                show={showModal}>
                <Modal.Header className='d-flex justify-content-between'>
                    <Modal.Title className="fw-6">{initialValues?.isEdit === true ? "Edit Activity Plan" : "Add Activity Plan"} </Modal.Title>
                    <div>
                        <Button variant="danger" onClick={() => { setShowModal(false); }} >
                            <MdClose />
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
                                onClickSaveData(values)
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
                                            <label className='fw-6' htmlFor="activityDate">Date : </label><br />
                                            <input
                                                name="activityDate"
                                                className="form-control"
                                                type="date"
                                                min={minDate}
                                                value={values?.activityDate || ""}
                                                onChange={(e) => {
                                                    console.log("e.target.value", e.target.value)
                                                    console.log("e.target.value45", typeof (e.target.value))
                                                    setFieldValue("activityDate", e.target.value)
                                                    onChangeActivityDate(e.target.value)
                                                }}
                                            />

                                        </Col>
                                        <Col xs={12} sm={12} md={4} lg={4} xl={4} xxl={4}>
                                            <label className='fw-6' htmlFor="fromTime">From Time : </label>
                                            <div>
                                                <TimePicker
                                                    className="form-control"
                                                    use12Hours
                                                    placeholder="Select Time"
                                                    format="h:mm A"
                                                    value={values?.fromTime ? moment(values?.fromTime, 'h:mm A') : null}
                                                    onChange={(time, timeString) => {
                                                        const formattedTime = timeString || '';
                                                        setFieldValue('fromTime', formattedTime)
                                                    }}
                                                    name="fromTime"
                                                    getPopupContainer={(trigger) => trigger.parentNode}

                                                />
                                            </div>
                                        </Col>
                                        {/* <Col xs={12} sm={12} md={4} lg={4} xl={4} xxl={4}>
                                            <label className='fw-6' htmlFor="toTime">To Time :</label>
                                            <div>
                                                <TimePicker
                                                    className="form-control"
                                                    use12Hours
                                                    placeholder="Select Time"
                                                    format="h:mm A"
                                                    value={values?.toTime ? moment(values?.toTime, 'h:mm A') : null}
                                                    onChange={(timee, timeString) => {
                                                        const formattedTime = timeString || '';
                                                        setFieldValue('toTime', formattedTime)
                                                    }}
                                                    name="toTime"
                                                    getPopupContainer={(trigger) => trigger.parentNode}
                                                />
                                            </div>
                                        </Col> */}
                                    </Row>

                                    <Row className="mb-3">
                                        <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                                            <label className='fw-6' htmlFor="activityDetails"> Meeting Details : </label>
                                            <Field as="textarea"
                                                name="activityDetails"
                                                value={values?.activityDetails}
                                                className="form-control"
                                            />
                                        </Col>
                                    </Row>

                                    <Row className="mb-3">
                                        <Col xs={12} sm={12} md={4} lg={4} xl={4} xxl={4}>
                                            <label className='fw-6' htmlFor="locationDetails">Meeting Place :</label>
                                            <Field name="locationDetails">
                                                {({ field, form }) => (
                                                    <Form.Select
                                                        {...field}
                                                        onChange={(e) => {
                                                            setFieldValue("locationDetails", e.target.value)
                                                        }}
                                                    >
                                                        <option value="">--Select--</option>
                                                        <option value="HCM Conf.. Hall, AP Sectt..">HCM Conf.. Hall, AP Sectt..</option>
                                                        <option value="Assembly Hall, Velagapudi">Assembly Hall, Velagapudi</option>
                                                        <option value="Cabinet Hall, AP Sectt..">Cabinet Hall, AP Sectt..</option>
                                                        <option value="CS Chambers , AP Sectt..">CS Chambers , AP Sectt..</option>
                                                        <option value="CS Conf.. Hall, AP Sectt..">CS Conf.. Hall, AP Sectt..</option>
                                                        <option value="CS Camp Office,Vijayawada">CS Camp Office,Vijayawada</option>
                                                        <option value="Others">Others</option>

                                                    </Form.Select>
                                                )}
                                            </Field>
                                        </Col>
                                        {values?.locationDetails === 'Others' ? (<Col xs={12} sm={12} md={8} lg={8} xl={8} xxl={8}>
                                            <label className='fw-6' htmlFor="others"> Others :</label>
                                            <Field
                                                // as="textarea"
                                                name="others"
                                                value={values?.others}
                                                className="form-control"
                                            />
                                        </Col>) : ''}
                                    </Row>

                                    <Row className="mb-3">
                                        <Col xs={12} sm={12} md={4} lg={4} xl={4} xxl={4}>
                                            <label className='fw-6' htmlFor="activityColor">Colour :</label>
                                            <Field name="activityColor">
                                                {({ field, form }) => (
                                                    <Form.Select
                                                        {...field}
                                                        onChange={(e) => {
                                                            setFieldValue("activityColor", e.target.value)
                                                        }}
                                                    >
                                                        <option value="0" style={{ color: "black" }}>Black</option>
                                                        <option value="1" style={{ color: "green" }}>Green</option>
                                                        <option value="2" style={{ color: "red" }}>Red</option>
                                                        <option value="3" style={{ color: "blue" }}>Blue</option>
                                                        <option value="4" style={{ color: "orange" }}>Orange</option>
                                                    </Form.Select>
                                                )}
                                            </Field>
                                        </Col>
                                    </Row>

                                    <Row>
                                        <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12} className="d-flex justify-content-end">
                                            <Button type="submit" variant="success" className="me-2"> {values?.isEdit ? "Update " : "Save "} </Button>
                                            <Button type="button" variant="danger" onClick={() => { setShowModal(false) }}>  Cancel </Button>
                                        </Col>
                                    </Row>

                                </form>
                            )}
                        </Formik>

                    </Container>
                </Modal.Body>
            </Modal>
        </>
    )
}

export default CSActivities
