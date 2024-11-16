import { useEffect, useState } from "react";
import { Field, Formik } from "formik";
import FormHeader from "../../Components/Header/FormHeader";
import { Button, Col, Container, Modal, Form, Row, OverlayTrigger, Tooltip } from "react-bootstrap";
import StickyRowTopStrip from "../../Components/utils/StickyRowTopStrip";
import { DatePicker, Space, TimePicker } from "antd";
import masterService from "../CommonServices/masterService";
import * as Yup from 'yup';
import { showNotification } from "../CommonServices/commonFunctions";





const CSActivities = () => {
    const [annexureMaxId, setAnnexureMaxId] = useState('')
    const [initialValues, setInitialValues] = useState(
        {
            csTxnId: annexureMaxId,
            activityDate: "",
            fromTime: '',
            toTime: '',
            activityDetails: '',
            locationDetails: '',
            activityOrder: '',
            activityColor: '',
            isEdit: false,
        }
    );

    const getAnnexMaxId = () => {
        masterService.getAnnexureMaxIdMst().then((res) => {
            setAnnexureMaxId(res?.data);
            // console.log("annexure list==>", annexureList);

        });
    };

    const onClickSaveData = (values) => {
        let formData = { ...values };
        // if (values?.isEdit) {
        //     masterService.updateSchemeMaster(values?.csTxnId, formData).then((res) => {
        //         if (res?.data?.status === "success") {
        //             showNotification("success", res?.data?.message);
        //             getRoleMst();
        //             setshowModal(false);
        //         } else {
        //             showNotification("warning", res?.data?.message);
        //         }
        //     });
        // }
        // else {
        masterService.saveCSDA(formData).then((res) => {
            if (res?.data?.status === "success") {
                showNotification("success", res?.data?.message);
            } else {
                showNotification("warning", res?.data?.message);
            }
        });
        // }
    };

    useEffect(() => {
        getAnnexMaxId()
    }, []);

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
                                    <label className='fw-6' htmlFor="filter2"> Date : </label>
                                    {/* <CDP /> */}
                                </Col>
                                <Col xs={12} sm={12} md={4} lg={4} xl={4} xxl={4}>
                                    <label className='fw-6' htmlFor="filter2"> From Time : </label>
                                    <div>
                                        <Space wrap>
                                            <TimePicker
                                                use12Hours
                                                format="h:mm a"
                                                onChange={onChange}
                                                className="form-control"
                                                name="toTime" />
                                        </Space>
                                    </div>
                                </Col>
                                <Col xs={12} sm={12} md={4} lg={4} xl={4} xxl={4}>
                                    <label className='fw-6' htmlFor="filter2"> To Time : </label>
                                    <div>
                                        <Space wrap>
                                            <TimePicker
                                                use12Hours
                                                format="h:mm a"
                                                onChange={onChange}
                                                className="form-control"
                                                name="toTime" />
                                        </Space>
                                    </div>
                                </Col>
                            </Row>
                            <Row className="mb-3">
                                <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                                    <label className='fw-6' htmlFor="filter2"> Meeting Details : </label>
                                    <Field as="textarea"
                                        name="activityDetails"
                                        value={values?.activityDetails}
                                        className="form-control"
                                    />
                                </Col>
                            </Row>
                            <Row className="mb-3">
                                <Col xs={12} sm={12} md={4} lg={4} xl={4} xxl={4}>
                                    <label className='fw-6' htmlFor="filter2"> Meeting Place : </label>
                                    <Field name="locationDetails">
                                        {({ field, form }) => (
                                            <Form.Select
                                                {...field}
                                                onChange={(e) => {
                                                    setFieldValue("locationDetails", e.target.value)
                                                }}
                                            >
                                                <option value="">--Select--</option>
                                                <option value="0">HCM Conf.. Hall, AP Sectt..</option>
                                                <option value="1">Assembly Hall, Velagapudi</option>
                                                <option value="2">Cabinet Hall, AP Sectt..</option>
                                                <option value="3">CS Chambers Hall, AP Sectt..</option>
                                                <option value="4">CS Conf.. Hall, AP Sectt..</option>
                                                <option value="5">Others</option>

                                            </Form.Select>
                                        )}
                                    </Field>
                                </Col>
                                <Col xs={12} sm={12} md={4} lg={4} xl={4} xxl={4}>
                                    <label className='fw-6' htmlFor="filter2"> Activity Preferance : </label>
                                    <Field
                                        type="text"
                                        name="activityOrder"
                                        value={values?.activityOrder}
                                        className="form-control"
                                    />
                                </Col>
                                <Col xs={12} sm={12} md={4} lg={4} xl={4} xxl={4}>
                                    <label className='fw-6' htmlFor="filter2"> Colour Preferance : </label>
                                    <Field
                                        type="text"
                                        name="activityColor"
                                        value={values?.activityColor}
                                        className="form-control"
                                    />
                                </Col>
                            </Row>

                            <Row>
                                <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12} className="my-3 text-end">
                                    <Button type="submit" className="me-2"> {values?.isEdit ? "Update " : "Save "} </Button>
                                    <Button type="button" variant="warning" >  Cancel </Button>
                                </Col>
                            </Row>

                        </form>
                    )}
                </Formik>

            </Container >

        </>
    )
}

export default CSActivities
