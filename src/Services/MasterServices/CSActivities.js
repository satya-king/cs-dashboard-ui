import { useEffect, useState } from "react";
import { Field, Formik, useField } from "formik";
import FormHeader from "../../Components/Header/FormHeader";
import ReactDatePicker from 'react-datepicker';
import { Button, Col, Container, Modal, Form, Row, OverlayTrigger, Tooltip } from "react-bootstrap";
import StickyRowTopStrip from "../../Components/utils/StickyRowTopStrip";
import { DatePicker, Space, TimePicker } from "antd";
import masterService from "../CommonServices/masterService";
import * as Yup from 'yup';
import { dateFormat, dateFormatWithoutTime, dateFormatWithoutTime2, dateFormatWithoutTime3, DELETE_ICON, DeleteConfirmationPopupWithIcon, EDIT_ICON, PDF_ICON, PRINT_ICON, showNotification } from "../CommonServices/commonFunctions";
import moment from "moment";
import { CustomReactDate } from "../../Components/utils/CustomInputs";
import ConfirmationModal from "../CommonServices/ConfirmationDialog";
import REGTable from "../Tables/RegularTable";
import { MdClose } from "react-icons/md";
import 'antd/dist/reset.css';
import { Header } from "glamorous";
import { BsFillPlusCircleFill } from "react-icons/bs";





const CSActivities = () => {
    const [annexureMaxId, setAnnexureMaxId] = useState('')
    const [selectedToDate, setSelectedToDate] = useState(null);
    const [selectedFromDate, setSelectedFromDate] = useState(null);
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
            toTime: '',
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
            width: "9%",
            accessor: (originalRow, index) => originalRow?.activityDate,
            Cell: ({ cell: { value } }) => (< div style={{ textAlign: "left" }}>{dateFormatWithoutTime(value)}</div>)

        },
        {
            Header: "From Time",
            width: "9%",
            accessor: "fromTime"
        },
        {
            Header: "To Time",
            width: "8%",
            accessor: "toTime"
        },
        {
            Header: "Activity Details",

            accessor: "activityDetails"
        },
        {
            Header: "Location Details",
            accessor: (originalRow, index) => originalRow?.locationDetails==="Others" ?(originalRow?.locationDetails+"-"+originalRow?.locationDetailsOthers):originalRow?.locationDetails ,
            //Cell: ({ cell: { value } }) => (< div style={{ textAlign: "left" }}>{value}</div>)
           
        },
        {
            id: "Action",
            width: "5%",
            Header: () => <div style={{ textAlign: "center" }}>Action</div>,
            accessor: (originalRow, index) => (
                <div style={{
                    textAlign: "center"
                }}>
                    <EDIT_ICON
                        size="20"
                        className="text-success"
                        onClick={() => {
                            onClickEditData(originalRow);
                        }}
                    />
              


                </div>
            ),
            button: true,
        },
        {
            id: "Delete",
            width: "5%",
            Header: () => <div style={{ textAlign: "center" }}>Delete</div>,
            accessor: (originalRow, index) => (
                <div style={{
                    textAlign: "center"
                }}>
                  
                    
                        <DeleteConfirmationPopupWithIcon component={<>
                            <DELETE_ICON size="18" className="text-danger" /></>}
                            confirm={() => {
                                onClickDeleteData(originalRow)
                            }} />
                  

                </div>
            ),
            button: true,
        },

    ]
    // const getAnnexMaxId = () => {
    //     masterService.getAnnexureMaxIdMst().then((res) => {
    //         setAnnexureMaxId(res?.data);

    //     });
    // };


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
        formData.append(`toTime`, values?.toTime)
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
        console.log("dateObject",dateObject)
        console.log("dateObject4455",typeof(dateObject))
        setInitialValues({
            ...initialValues,
            csTxnId: originalRow?.csTxnId,
            activityDate: dateObject,
            fromTime: originalRow?.fromTime,
            toTime: originalRow?.toTime,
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
        const today = new Date();
        const formattedDate = dateFormatWithoutTime2(today);
        console.log("formattedDate",formattedDate)
        console.log("formattedDate1123",typeof(formattedDate))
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
 
    const onClickPrint = ()=>{
        masterService.getCSActivitiesDataPrint(selectedFromDate, selectedToDate).then(res=>{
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
            toTime: "",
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
                            <h1>Chief Secretary Work Plan</h1>
                        </div>
                    </Col>
                </Row>
            </Container>

            <Container className="outer-page-content-container-big-large ">
                <StickyRowTopStrip />

                <Row className="mb-5">
                    <Col xs={12} sm={12} md={4} lg={3} xl={3} xxl={3}>
                        <label className='fw-6' htmlFor="activityDate"> Activity From Date : </label><br />
                        <input
                            name="activityDate"
                            style={{ padding: '7px', width: '290px' }}
                            type="date"
                            value={selectedFromDate}
                            onChange={(e) => { onChangeActivityFromDate(e.target.value) }}
                        />

                    </Col>

                    <Col xs={12} sm={12} md={4} lg={3} xl={3} xxl={3} >
                        <label className='fw-6' htmlFor="activityDate"> Activity To Date : </label><br />
                        <input
                            name="activityDate"
                            style={{ padding: '7px', width: '290px' }}
                            type="date"
                            value={selectedToDate}
                            onChange={(e) => {
                                onChangeActivityToDate(e.target.value);
                                setOnChangeToDate(true)
                            }}
                        />

                    </Col>
                    <Col xs={12} sm={12} md={1} lg={1} xl={1} xxl={1} style={{ textAlign: 'left', marginTop: '1.5em' }} >
                        <Button variant="success" onClick={() => { getCSaActivityData() }}>Get</Button>
                    </Col>

                </Row>
                <Row className="mb-3">
                    {/* <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12} className="mt-2 daitable"> */}
                    {/* <table className="table table-striped table-bordered table-hover" size="xl" style={tableStyle}>
                            <thead>
                                <tr>
                                    <th colSpan={6} style={{ color: 'red', textTransform: 'uppercase', fontSize: '2em', fontWeight: '500' }}>
                                        Cheif Secretary's Office
                                    </th>
                                </tr>
                                <tr>
                                    <th colSpan={6} style={{ color: 'white', textTransform: 'uppercase', fontSize: '2em', fontWeight: '500' }}>
                                        Work Plan
                                    </th>
                                </tr>

                            </thead>
                            
                          
                             
                                    <tbody>
                                        {csActivityData.length > 0 ? 
                                        (
                                            csActivityData?.map((item, i) => {
                                                return(
                                                <tr>
                                                    <td >{dateFormatWithoutTime(item?.activityDate)}</td>
                                                    <td >{item?.fromTime}-{item?.toTime}</td>
                                                    <td colspan="2">{item?.activityDetails}</td>
                                                    <td >{item?.locationDetails}</td>
                                                    <td>{item?.activityOrder}</td>
                                                  
                                                </tr>
                                             ) })

                                        ) :(
                                            <tr>
                                              <td colSpan="6" style={{textAlign:"center"}}>No data available</td>
                                            </tr>)}
                                   
                                    </tbody>
                              

                        </table> */}
                    {/* </Col> */}
                    <Col xs={12} sm={12}md={9} lg={9} xl={9}  xxl={9}>
                    </Col>
                    <Col xs={12} sm={12} md={3} lg={3} xl={3} xxl={3} style={{ textAlign: 'right' }} >
                        <button onClick={() => { onAddClick() }} className='btn btn-warning'>
                            <BsFillPlusCircleFill className='me-2 fs-6' />Add
                        </button>&nbsp; &nbsp;
                        <button onClick={() => { 
                        onClickPrint() 
                        }} className='btn btn-primary'><PRINT_ICON className='me-2 fs-6' />Print</button>
                    </Col>
                  
                  
                    </Row>
                    <Row className="mb-3">
                    <REGTable
                        columns={columns}
                        data={csActivityData}
                        pagination={true}
                        paginationPerPage="10"
                        persistTableHead={true}
                    />


                </Row>





            </Container>

            <Modal size="xl"
                aria-labelledby="contained-modal-title-vcenter"
                centered
                show={showModal}>
                <Modal.Header className='d-flex justify-content-between'>
                    <Modal.Title>{initialValues?.isEdit === true ? "Edit " : "Add "} </Modal.Title>
                    <div className=''><Button
                        type="button"
                        variant="secondary"
                        onClick={() => {
                            setShowModal(false);
                        }}
                    >
                        <MdClose />
                    </Button></div>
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
                                            <label className='fw-6' htmlFor="activityDate"> Date : </label><br />
                                            <input
                                                name="activityDate"
                                                style={{ padding: '7px', width: '300px' }}
                                                type="date"
                                                min={minDate}
                                                value={values?.activityDate || ""}
                                                onChange={(e) => {
                                                    console.log("e.target.value",e.target.value)
                                                    console.log("e.target.value45",typeof(e.target.value))
                                                    setFieldValue("activityDate", e.target.value)
                                                    onChangeActivityDate(e.target.value)
                                                }}
                                            />

                                        </Col>
                                        <Col xs={12} sm={12} md={4} lg={4} xl={4} xxl={4}>
                                            <label className='fw-6' htmlFor="fromTime"> From Time : </label>
                                            <div>
                                                <TimePicker
                                                    style={{ padding: '7px', width: '300px' }}
                                                    use12Hours
                                                    placeholder="Select Time"
                                                    format="h:mm a"
                                                    value={values?.fromTime ? moment(values?.fromTime, 'h:mm a') : null}
                                                    onChange={(time, timeString) => {
                                                        const formattedTime = timeString || '';
                                                        setFieldValue('fromTime', formattedTime)
                                                    }

                                                    }
                                                    className="form-control"
                                                    name="fromTime"
                                                    getPopupContainer={(trigger) => trigger.parentNode}

                                                />
                                            </div>
                                        </Col>
                                        <Col xs={12} sm={12} md={4} lg={4} xl={4} xxl={4}>
                                            <label className='fw-6' htmlFor="toTime"> To Time : </label>
                                            <div>
                                                <TimePicker
                                                    style={{ padding: '7px', width: '300px' }}
                                                    use12Hours
                                                    placeholder="Select Time"
                                                    format="h:mm a"
                                                    value={values?.toTime ? moment(values?.toTime, 'h:mm a') : null}
                                                    onChange={(timee, timeString) => {
                                                        const formattedTime = timeString || '';
                                                        setFieldValue('toTime', formattedTime)
                                                    }

                                                    }
                                                    className="form-control"
                                                    name="toTime"
                                                    getPopupContainer={(trigger) => trigger.parentNode}
                                                />
                                            </div>
                                        </Col>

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
                                            <label className='fw-6' htmlFor="locationDetails"> Meeting Place : </label>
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
                                            <label className='fw-6' htmlFor="others"> Others : </label>
                                            <Field
                                                as="textarea"
                                                name="others"
                                                value={values?.others}
                                                className="form-control"
                                            />
                                        </Col>) : ''}


                                    </Row>
                                    <Row className="mb-3">
                                        <Col xs={12} sm={12} md={4} lg={4} xl={4} xxl={4}>
                                            <label className='fw-6' htmlFor="activityColor"> Colour  : </label>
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
                                        <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12} className="my-3 text-end">
                                            <Button type="submit" className="me-2"> {values?.isEdit ? "Update " : "Save "} </Button>
                                            <Button type="button" variant="warning" onClick={() => { setShowModal(false) }}>  Cancel </Button>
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
