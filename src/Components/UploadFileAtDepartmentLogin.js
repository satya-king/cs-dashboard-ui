import React, { useEffect, useRef, useState } from 'react';
import { Button, Col, Container, Modal, Row, Form } from "react-bootstrap";
import { useReactToPrint } from 'react-to-print';
import FormHeader from './Header/FormHeader';
import StickyRowTopStrip from './utils/StickyRowTopStrip';
import masterService from '../Services/CommonServices/masterService';
import REGTable from '../Services/Tables/RegularTable';
import { Formik, Field } from 'formik';
import * as Yup from 'yup';
import { DETAILS_OF_WORK_LENGTH, remaininCharacters, showNotification } from '../Services/CommonServices/commonFunctions';
import { ErrorMessage } from 'formik';

const UploadFileAtDepartmentLogin = () => {

    const [itemData, setItems] = useState([]);
    const [initialValues, setInitialValues] = useState({
        items: '',
        remarks: '',
        uploadFile: '',
    })
    useEffect(() => {
        getSchemeItemMst()
    }, [])


    const getSchemeItemMst = () => {
        masterService.getAllItemsForUploadFileDept().then(res => {
            setItems(res?.data)
        })
    }



    const columns = [ {
       
            Header: 'Sl.No',
            accessor: (originalRow, i) => <>
            {i + 1}</>,
            Cell: ({ cell: { value } }) => (<div>
                <span style={{ testAlign: "center" 

                }}>
                    {value}
                </span>
            </div>),
        },
        {
            Header: 'Item',
            accessor: (originalRow, index) => originalRow,
            Cell: ({ cell: { value } }) => (
            <div className=''>
                {value?.item
                }
            </div>),  },]
      




    


    const onClickSave = (values) => {
        console.log("values", values)

        values["ItemId"] = (values?.items ?? "").split("-")[0]
        values["ItemName"] = (values?.items ?? "").split("-")[1]

        let formData = new FormData();
        Object.keys(values).forEach(key => {
            formData.append(`${key}`, values[key]
                
            )
        })

        masterService.saveUploadFileAtDeptLogin(formData).then((res) => {
            if (res?.data?.status === "success") {
                showNotification("success", res?.data?.message);
                // getSchemeMst();
            } else {
                showNotification("warning", res?.data?.message);
            }
        });

    }

    return (
        <>
            <FormHeader formHeading="" className=""></FormHeader>
            <Container fluid className='outer-page-content-container-big-large-withoutstyle'>
                    <Row className='mb-4'>
                        <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12} className="page-titlespacing mb-0 ">
                            <div className="inner-herbpage-service-title-menu m-0">
                                <h1 className=''>Upload File</h1>
                            </div>
                        </Col>
                    </Row>
                </Container>
            <Container className="outer-page-content-container-big-large ">
                <StickyRowTopStrip />

                <Formik initialValues={initialValues}
                    enableReinitialize={true}
                    validationSchema={Yup.object().shape({
                        items: Yup.string().nullable().required('Required'),
                        uploadFile: Yup.mixed().nullable().required('Required!')
                            .test('format', 'please choose file type PDF only', (value) => value ? value.name.split('.')[value.name.split('.').length - 1] == 'pdf' : false)
                            .test('filesize', 'file size should be less than 1MB', (value) => value ? value.size < 1000000 ? true : null : null).required('Required!'),
                        remarks: Yup.string().nullable().required("Remarks is required"),
                    })}

                    onSubmit={(values, { resetForm }) => {
                        onClickSave(values)
                    }}
                >
                    {({ errors, handleSubmit, touched, values, setFieldValue, setFieldTouched, handleChange, setValues }) => (

                        <form noValidate onSubmit={handleSubmit} >

                            <Row className='m-3'>
                                <Col xs={12} sm={12} md={4} lg={4} xl={4} xxl={4}>
                                    <label htmlFor="items">Select Item: <span className="text-danger">*</span></label>
                                    <Field name="items">
                                        {({ field, form }) => (
                                            <Form.Select
                                                {...field}
                                                onChange={(e) => {
                                                    const { name, value } = e.target
                                                    handleChange(e)
                                                }}
                                            >
                                                <option value="">Select</option>
                                                {itemData?.map((option, i) => (
                                                    <option key={i} value={option?.id}>{option?.itemDescription}</option>
                                                ))}
                                            </Form.Select>
                                        )}
                                    </Field>
                                    {touched.items && errors.items && <small className="text-danger form-text">{errors.items}</small>}

                                </Col>
                            </Row>

                            <Row className='m-3'>
                                <Col xs={12} sm={12} md={12} lg={4} xl={4} xxl={4}>
                                    <label htmlFor="uploadFile"><b>Upload File</b><span className="text-danger">*</span></label>
                                    <input type="file" accept='.pdf' className="form-control" name={`uploadFile`}
                                        onChange={e => {
                                            const { name } = e.target;
                                            const file = e.target.files[0];
                                            if (file) {
                                                const size = file.size;
                                                const fileName = file.name; 
                                                if (size < 1000000) {
                                                    setFieldValue(name, file);
                                                    setFieldValue("fileName",fileName)
                                                    console.log("Uploaded file:", fileName); 
                                                } else {
                                                    showNotification("error", "File Must be Less than 1 MB");
                                                    e.target.files = null;
                                                }
                                            }
                                        }} />
                                    <small className="text-danger form-text"><ErrorMessage name={`uploadFile`} /></small>
                                </Col>

                            </Row>
                            <Row className='m-3'>
                                <Col xs={12} sm={12} md={12} lg={8} xl={8} xxl={8}>
                                    <label><b>Remarks (MCLR/ any other particulars){remaininCharacters(DETAILS_OF_WORK_LENGTH, values?.remarks)} :</b><span className="text-danger">*</span></label>
                                    <Field as="textarea" name="remarks" value={values?.remarks}
                                        className="form-control" maxLength={DETAILS_OF_WORK_LENGTH} />
                                    {touched.remarks && errors.remarks && <small className="text-danger form-text">
                                        {errors.remarks}</small>}
                                </Col>

                                <Col xs={12} sm={12} md={2} lg={2} xl={2} xxl={2} >
                                    <Button type="submit" className='sub-dis-button' style={{ marginTop: '29px' }}>Save </Button>&nbsp;

                                </Col>
                            </Row>


                            <Row className='mt-5 m-3'>
                                <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>

                                </Col>
                            </Row>



                        </form>
                    )}
                </Formik>


            </Container >

        </>
    )

}
export default UploadFileAtDepartmentLogin;



