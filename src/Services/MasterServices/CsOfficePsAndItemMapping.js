import { Field, Formik } from 'formik';
import React, { useEffect, useState } from 'react';
import { Button, Col, Container, Form, Row, Table } from "react-bootstrap";
import * as Yup from 'yup';
import FormHeader from '../../Components/Header/FormHeader';
import { showNotification } from '../CommonServices/commonFunctions';
import masterService from '../CommonServices/masterService';
import StickyRowTopStrip from '../../Components/utils/StickyRowTopStrip';

const CsOfficePsAndItemsMapping = (props) => {
    const [csOfficersList, setCsOfficersList] = useState([])
    const [originalRowData, setOriginalRowData] = useState([])
    const [data, setData] = useState([])
    const [show, setShow] = useState(false)
    const [sectorPoConfirmationList, setSectorPoConfirmationList] = useState([]);
    const [initialValues, setInitialValues] = useState({
        userSerialNo: '',

    })

    const columns = React.useMemo(
        () => [
            {
                Header: "S.No",
                Footer: "",
                accessor: (originalRow, index) => index + 1,
                Cell: ({ cell: { value } }) => (
                    <div style={{ textAlign: "center" }}>{value}</div>
                ),
            },


            {
                id: "boothName",
                Header: () => <div style={{ textAlign: "left" }}>Polling Station Name</div>,
                accessor: "boothName",
                Cell: ({ cell: { value } }) => (
                    <div style={{ textAlign: "left" }}>{value}</div>
                ),
            },


            {
                Header: "Action",
                accessor: (item, i) => (
                    <div>
                        <input type="checkbox" name='status' checked={item?.status}
                            onChange={(e) => {
                                handleSect(e, i, item)
                                setOriginalRowData(item)
                            }
                            }
                        />

                    </div>
                ),
                button: true,
            },
        ],
        []
    );
    useEffect(() => {
     let a = '1343-2A';
     console.log("Alli@@@@+++====",a.split("-")[0])
        getCsOfficersList()
    }, [])

    const getCsOfficersList = () => {
        masterService.getCsOfficersList().then(res =>
            setCsOfficersList(res.data)
        )
    }
    const getSectorPoConfirmationList = () => {
        let assemblyCode = localStorage?.getItem("assemblyCode")
        masterService.getCsOfficersList().then(res =>
            setSectorPoConfirmationList(res.data)
        )
    }
    const onClickGet = (values) => {
        let userSerialNo = values?.userSerialNo
        masterService.getMappingofCsOfficersAndItemsList(userSerialNo).then(res => {
            setData(res?.data)
        })

        setShow(true)
    }

    const onClickSave = (values) => {
        let selectedItem = values?.userSerialNo

        // let td = data?.filter(it => it?.status === true)
        let td = data?.filter(it => it?.status === true).map(item => {
            const [itemId, itemName] = item.id.split('-');
            return {
                ...item,
                itemId: itemId,
                itemName: itemName
            };
        });
        console.log("td data ====> ", values?.userSerialNo);
        if (td?.length <= 0) {
            showNotification("error", "Please Select Atleast One Field")
            return;
        }
        else {
            masterService.saveMappingofCsOfficersAndItemsList(td, selectedItem).then(res => {
                if (res?.data?.status === 'success') {
                    showNotification('success', res?.data?.message)
                }
                else if (res?.data?.status === 'error') {
                    showNotification("error", res?.data?.message)
                }
            })
        }
    }
    const handleSect = (e, i, item) => {
        let array = [...data]
        console.log("array status----", array[i]["status"])
        console.log("item----", item)
        array[i]["status"] = e.target.checked
        setData(array);
        console.log("array123---", array)
    }

    return (
        <>
            <FormHeader formHeading="" className=""></FormHeader>
            <Container className='outer-page-content-container-big-large-withoutstyle'>
                <Row className='mb-4'>
                    <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12} className="page-titlespacing mb-0 ">
                        <div className="inner-herbpage-service-title-menu m-0">
                            <h1 className=''>Mapping of CS Office PS and Items</h1>
                        </div>
                    </Col>
                </Row>
            </Container>
            <Container className="outer-page-content-container-big-large ">
                <StickyRowTopStrip />
                <Formik initialValues={initialValues}
                    enableReinitialize={true}
                    validationSchema={Yup.object().shape({
                        userSerialNo: Yup.string().nullable().required('Required'),
                    })}

                    onSubmit={(values, { resetForm }) => {
                        onClickGet(values)
                    }}
                >
                    {({ errors, handleSubmit, touched, values, setFieldValue, handleChange, setValues }) => (

                        <form noValidate onSubmit={handleSubmit} >

                            <Row className='m-3'>
                                <Col xs={12} sm={12} md={4} lg={4} xl={4} xxl={4}>
                                    <label htmlFor="userSerialNo">Select CS Officer: <span className="text-danger">*</span></label>
                                    <Field name="userSerialNo">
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
                                                {csOfficersList?.map((option, i) => (
                                                    <option key={i} value={option?.userSerialNo}>{option?.officerName}</option>
                                                ))}
                                            </Form.Select>
                                        )}
                                    </Field>
                                    {touched.userSerialNo && errors.userSerialNo && <small className="text-danger form-text">{errors.userSerialNo}</small>}

                                </Col>

                                <Col xs={12} sm={12} md={2} lg={2} xl={2} xxl={2}>
                                    <Button type="submit" className='sub-dis-button' style={{ marginTop: '22px' }}>Get </Button>&nbsp;

                                </Col>
                            </Row>


                            <Row className='mt-5 m-3'>
                                <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                                    {data?.length > 0 &&
                                        <>
                                            <div className='notes-scroll'>

                                                < Table className="table table-striped table-bordered table-hover ">
                                                    <thead>
                                                        <tr>
                                                            <th style={{ color: '#000', backgroundColor: '#4a4a4a', verticalAlign: "baseline", fontSize: '18px', color: '#fff', fontWeight: '500', textAlign: 'center' }}>S.No</th>
                                                            <th style={{ color: '#000', backgroundColor: '#4a4a4a', verticalAlign: "baseline", fontSize: '18px', color: '#fff', fontWeight: '500', textAlign: 'left' }}>Item</th>
                                                            <th style={{ color: '#000', backgroundColor: '#4a4a4a', verticalAlign: "baseline", fontSize: '18px', color: '#fff', fontWeight: '500', textAlign: 'center' }}>Action</th>
                                                        </tr>
                                                    </thead>

                                                    {data?.map((item, i) => (
                                                        <tbody>
                                                            <tr key={i}>
                                                                <td style={{ textAlign: 'center' }}>{i + 1}</td>
                                                                <td style={{ textAlign: 'left' }}>{item?.itemDescription}</td>
                                                                <td style={{ textAlign: 'center' }}><input type="checkbox" name='status' checked={item?.status}
                                                                    onChange={(e) => {
                                                                        handleSect(e, i, item)
                                                                    }
                                                                    }
                                                                /></td>
                                                            </tr>
                                                        </tbody>))}
                                                </Table>
                                            </div>
                                        </>
                                    }
                                </Col>
                            </Row>
                        
                            {show &&
                                <Row className='m-3'>
                                    <div className='d-flex justify-content-end'>
                                        <Col xs={12} sm={12} md={9} lg={9} xl={9} xxl={9}></Col>
                                        <Col xs={12} sm={12} md={2} lg={2} xl={2} xxl={2} style={{ textAlign: "right" }}>
                                            <Button type="button"
                                                className='sub-dis-button'
                                                onClick={() => onClickSave(values)} variant="primary" style={{ marginTop: '22px' }} >Details Confirmed
                                            </Button>
                                        </Col>
                                    </div>

                                </Row>}
                        </form>
                    )}
                </Formik>
            </Container >

        </>
    )

}
export default CsOfficePsAndItemsMapping;