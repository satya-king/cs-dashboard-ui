import React, { useEffect, useRef, useState } from 'react';
import FormHeader from '../../Components/Header/FormHeader';
import { Button, Col, Container, Form, Row } from 'react-bootstrap';
import StickyRowTopStrip from '../../Components/utils/StickyRowTopStrip';
import masterService from '../CommonServices/masterService';
import * as yup from 'yup'
import { ErrorMessage, Field, FieldArray, Formik } from 'formik';
import { showNotification } from '../CommonServices/commonFunctions';

const Item8iServiceForm = ({ txnCode, secDept, data, initialValues, setInitialValues, mainData, afterSave, view, setReadOnlyMode }) => {

    const cellStyle = { width: "100px" }
    const cellStyleBold = { fontWeight: "bold", width: "100px" }
    const labelStyleWidth = { width: "180px" }


    const headerStyle = { textAlign: "center" }
    const headerStyleLeft = { textAlign: "left" }
    const headerStyleRemarks = { textAlign: "center", width: "500px" }

    const maxRemarksLength = 5000
    const maxMainDataTextLength = 500
    const maxMainCodeTextLength = 50
    const tableStyle = {}
    // const [secDept, setSecDept] = useState([]);
    const [hodDept, setHodDept] = useState([]);

    useEffect(() => {
        if (txnCode != null)
            getTypeBCDataByTxnId(txnCode)
    }, [txnCode])

    const submitForm = (formData) => {
        console.log('xyz-start', formData);
        const fD = {
            itemId: "8",
            subItemId: formData?.slNo,
            subItemIdAdd: "",
            ...formData
        }
        console.log('xyz-start', formData);
        if (fD.isEdit) {
            console.log('xyz-start-update', ({ slNo: fD?.slNo, fD }));
            masterService.updatetem8iData(formData?.csTxnId, fD).then(res => {
                if (res?.data?.status === "success") {
                    showNotification("success", res?.data?.message);
                    afterSave()
                } else {
                    showNotification("warning", res?.data?.message);
                }
            })
        } else {
            console.log('xyz-start-save', formData);
            masterService.savetem8iData(fD).then(res => {
                if (res?.data?.status === "success") {
                    showNotification("success", res?.data?.message);
                    afterSave()
                } else {
                    showNotification("warning", res?.data?.message);
                }
            })
        }
        console.log('xyz-end', formData);
    }

    // const getSecDept = () => {
    //     masterService.getSecDept().then(res => {
    //         setSecDept(res.data)
    //     })
    // }

    const getHodDept = (code) => {
        masterService.getHodBySec(code).then(res => {
            setHodDept(res.data)
        })
    }

    const getTypeBCDataByTxnId = (code) => {
        masterService.getTypeBCDataByTxnId(code).then(res => {
            // console.log("xyz", res.data);
            getTypeBCData(res.data)
        })
    }

    const getTypeBCData = (typeData) => {
        // console.log("xyz", typeData);
        // console.log("xyz-1", data);
        // console.log("xyz", typeData.length > 0);
        // console.log("xyz-2", (data.A && data.B && data.C));

        if ((typeData.length > 0) && (data.B)) {

            console.log("xyz-success", typeData);
            console.log("xyz-success", data);

            const typeB = []
            const typeC = []
            data['B'].map(x => {
                const temp = typeData.find(y => y.fieldId == x.fieldId)
                typeB.push({
                    ...temp
                })
            })
            data['C'].map(x => {
                const temp = typeData.find(y => y.fieldId == x.fieldId)
                typeC.push({
                    ...temp
                })
            })
            console.log('xyz', {
                ...mainData,
                slNo: "",
                deptId: mainData?.deptId,
                secDeptId: mainData?.secDeptId,
                centSecScheme: mainData?.centralSectorScheme,
                briefDescOfScheme: mainData?.briefDescriptionOfScheme,
                centSchemeCode: mainData?.centralSchemeCode,
                stateLinkSchemeCode: mainData?.stateLinkedSchemeCode,
                stateLinkSchemeName: mainData?.stateLinkedSchemeName,
                status: mainData?.status,
                typeB,
                typeC
            });

            getHodDept(mainData?.secDeptId)
            setInitialValues({
                ...mainData,
                slNo: mainData?.subItemId,
                deptId: mainData?.deptId,
                secDeptId: mainData?.secDeptId,
                centSecScheme: mainData?.centralSectorScheme,
                briefDescOfScheme: mainData?.briefDescriptionOfScheme,
                centSchemeCode: mainData?.centralSchemeCode,
                stateLinkSchemeCode: mainData?.stateLinkedSchemeCode,
                stateLinkSchemeName: mainData?.stateLinkedSchemeName,
                status: mainData?.status,
                typeB,
                typeC,
                isEdit: true
            })
        }
    }



    return (
        <>
            <Formik
                initialValues={initialValues}
                enableReinitialize={true}
                validationSchema={yup.object({
                    slNo: yup.string().required("ID cannot be empty"),
                    secDeptId: yup.string().required("Name of the Secretariat Department cannot be empty"),
                    deptId: yup.string().required("Name of the HOD cannot be empty"),
                    centSecScheme: yup.string().required("Name of the Central Sector Scheme cannot be empty"),
                    briefDescOfScheme: yup.string().required("Brief description of Scheme cannot be empty"),
                    centSchemeCode: yup.string().required("Central Scheme Code cannot be empty"),
                    stateLinkSchemeCode: yup.string().required("State Linked Scheme Code cannot be empty"),
                    stateLinkSchemeName: yup.string().required("Name of the State Linked Scheme cannot be empty"),
                    status: yup.string().required("Select a Status"),
                    typeB: yup.array().of(
                        yup.object().shape({
                            amount: yup
                                .number()
                                .required("Enter Amount")
                                .typeError("Amount must be a number"),
                            // remarks: yup
                            //     .string()
                            //     .required("Enter Remarks")
                            //     .max(maxRemarksLength, `Max ${maxRemarksLength} characters`),
                            // Add any other properties here
                        })
                    ),
                    typeC: yup.array().of(
                        yup.object().shape({
                            amount: yup
                                .number()
                                .required("Enter Amount")
                                .typeError("Amount must be a number"),
                            quantity: yup
                                .number()
                                .required("Enter Quantity")
                                .typeError("Quantity must be a number"),
                            // remarks: yup
                            //     .string()
                            //     .required("Enter Remarks")
                            //     .max(maxRemarksLength, `Max ${maxRemarksLength} characters`),
                            // Add any other properties here
                        })
                    ),
                })}
                onSubmit={(values, { resetForm }) => {
                    // onClickConfirm(values, resetForm);
                    const formData = {
                        ...values,
                        groupFieldC: [...values.typeB, ...values.typeC]
                    }
                    console.log("xyz", formData);
                    submitForm(formData)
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



                        {
                            (data.A && data.B && data.C && initialValues.typeB && initialValues.typeC) && <div className='daitable'>
                                <table className="table table-striped table-bordered table-hover" size="xl" style={tableStyle}>
                                    <thead>
                                        <tr>
                                            <th style={{ ...headerStyle, textAlign: 'center' }} colSpan="6">GoI Schemes Monitoring and Progress</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        <tr>
                                            <td>1</td>
                                            <td style={labelStyleWidth}>Sl. No.</td>
                                            <td colspan="4">
                                                {
                                                    view ? <>
                                                        {values?.slNo}
                                                    </> : <>
                                                        <Field
                                                            type="text"
                                                            name={`slNo`}
                                                            value={values?.slNo}
                                                            className="form-control"
                                                            // maxLength={10}
                                                            disabled
                                                        />
                                                        <ErrorMessage className='text-danger' name={`slNo`} component="div" />
                                                    </>
                                                }
                                            </td>
                                        </tr>

                                        <tr>
                                            <td>2</td>
                                            <td>Name of the Secretariat Department</td>
                                            <td colspan="4">
                                                {
                                                    view ? <>
                                                        {
                                                            secDept.find((item, i) => (item.deptId == values?.secDeptId))?.deptName
                                                        }
                                                    </> : <>
                                                        <Field
                                                            name={`secDeptId`}
                                                            className='form-control'
                                                            value={values?.secDeptId}
                                                        >
                                                            {({ field, form }) => (
                                                                <Form.Select
                                                                    {...field}
                                                                    name='secDeptId'
                                                                    className='form-control'
                                                                    onChange={(e) => {
                                                                        setFieldValue(e.target.name, e.target.value);
                                                                        if (e.target.value != '')
                                                                            getHodDept(e.target.value);
                                                                    }}
                                                                >
                                                                    <option value=''>--select--</option>
                                                                    {secDept.map((item, i) => (
                                                                        <option key={i} value={item?.deptId} label={item?.deptName} />
                                                                    ))}

                                                                </Form.Select>
                                                            )}
                                                        </Field>
                                                        <ErrorMessage className='text-danger' name={`secDeptId`} component="div" />
                                                    </>
                                                }
                                            </td>
                                        </tr>

                                        <tr>
                                            <td>3</td>
                                            <td>Name of the HOD</td>
                                            <td colspan="4">
                                                {
                                                    view ? <>
                                                        {
                                                            hodDept.find((item, i) => (item.deptId == values?.secDeptId))?.deptName
                                                        }
                                                    </> : <>
                                                        <Field
                                                            name={`deptId`}
                                                            className='form-control'
                                                            value={values?.deptId}
                                                        >
                                                            {({ field, form }) => (
                                                                <Form.Select
                                                                    {...field} name='deptId' className='form-control'
                                                                    disabled={hodDept.length == 0}
                                                                    onChange={(e) => {
                                                                        setFieldValue(e.target.name, e.target.value);
                                                                    }}
                                                                >
                                                                    <option value=''>--select--</option>
                                                                    {hodDept.map((item, i) => (
                                                                        <option key={i} value={item?.deptId} label={item?.deptName} />
                                                                    ))}
                                                                </Form.Select>
                                                            )}
                                                        </Field>
                                                        <ErrorMessage className='text-danger' name={`deptId`} component="div" />
                                                    </>
                                                }

                                            </td>
                                        </tr>

                                        <tr>
                                            <td>4</td>
                                            <td>Name of the Central Sector Scheme</td>
                                            <td colspan="4">
                                                {
                                                    view ? <>
                                                        {values?.centSecScheme}
                                                    </> : <>
                                                        <span> <b> Remaining characters : </b> {maxMainDataTextLength - (values.centSecScheme.length || 0)} </span>
                                                        <Form.Control
                                                            as="textarea"
                                                            maxLength={maxMainDataTextLength}
                                                            rows={3}
                                                            name={`centSecScheme`}
                                                            value={values?.centSecScheme}
                                                            className="form-control"
                                                            onChange={(e) => {
                                                                setFieldValue(e.target.name, e.target.value);
                                                            }}
                                                        />
                                                        <ErrorMessage className='text-danger' name={`centSecScheme`} component="div" />
                                                    </>
                                                }
                                            </td>
                                        </tr>

                                        <tr>
                                            <td>5</td>
                                            <td>Brief description of Scheme</td>
                                            <td colspan="4">
                                                {
                                                    view ? <>
                                                        {values?.briefDescOfScheme}
                                                    </> : <>
                                                        <span> <b> Remaining characters : </b> {maxMainDataTextLength - (values.briefDescOfScheme.length || 0)} </span>
                                                        <Form.Control
                                                            as="textarea"
                                                            maxLength={maxMainDataTextLength}
                                                            rows={3}
                                                            name={`briefDescOfScheme`}
                                                            value={values?.briefDescOfScheme}
                                                            className="form-control"
                                                            onChange={(e) => {
                                                                setFieldValue(e.target.name, e.target.value);
                                                            }}
                                                        />
                                                        <ErrorMessage className='text-danger' name={`briefDescOfScheme`} component="div" />
                                                    </>
                                                }
                                            </td>
                                        </tr>

                                        <tr>
                                            <td>6</td>
                                            <td>Central Scheme Code</td>
                                            <td colspan="4">
                                                {
                                                    view ? <>
                                                        {values?.centSchemeCode}
                                                    </> : <>
                                                        <span> <b> Remaining characters : </b> {maxMainCodeTextLength - (values.centSchemeCode.length || 0)} </span>
                                                        <Form.Control
                                                            as="textarea"
                                                            maxLength={maxMainCodeTextLength}
                                                            rows={3}
                                                            name={`centSchemeCode`}
                                                            value={values?.centSchemeCode}
                                                            className="form-control"
                                                            onChange={(e) => {
                                                                setFieldValue(e.target.name, e.target.value);
                                                            }}
                                                        />
                                                        <ErrorMessage className='text-danger' name={`centSchemeCode`} component="div" />
                                                    </>
                                                }
                                            </td>
                                        </tr>

                                        <tr>
                                            <td>7</td>
                                            <td>State Linked Scheme Code</td>
                                            <td colspan="4">
                                                {
                                                    view ? <>
                                                        {values?.stateLinkSchemeCode}
                                                    </> : <>
                                                        <span> <b> Remaining characters : </b> {maxMainCodeTextLength - (values.stateLinkSchemeCode.length || 0)} </span>
                                                        <Form.Control
                                                            as="textarea"
                                                            maxLength={maxMainCodeTextLength}
                                                            rows={3}
                                                            name={`stateLinkSchemeCode`}
                                                            value={values?.stateLinkSchemeCode}
                                                            className="form-control"
                                                            onChange={(e) => {
                                                                setFieldValue(e.target.name, e.target.value);
                                                            }}
                                                        />
                                                        <ErrorMessage className='text-danger' name={`stateLinkSchemeCode`} component="div" />
                                                    </>
                                                }
                                            </td>
                                        </tr>

                                        <tr>
                                            <td>8</td>
                                            <td>Name of the State Linked Scheme</td>
                                            <td colspan="4">
                                                {
                                                    view ? <>
                                                        {values?.stateLinkSchemeName}
                                                    </> : <>
                                                        <span> <b> Remaining characters : </b> {maxMainDataTextLength - (values.stateLinkSchemeName.length || 0)} </span>
                                                        <Form.Control
                                                            as="textarea"
                                                            maxLength={maxMainDataTextLength}
                                                            rows={3}
                                                            name={`stateLinkSchemeName`}
                                                            value={values?.stateLinkSchemeName}
                                                            className="form-control"
                                                            onChange={(e) => {
                                                                setFieldValue(e.target.name, e.target.value);
                                                            }}
                                                        />
                                                        <ErrorMessage className='text-danger' name={`stateLinkSchemeName`} component="div" />
                                                    </>
                                                }

                                            </td>
                                        </tr>

                                        <tr>
                                            <th style={headerStyleLeft} colSpan="3">Balance Amount to be Utilized</th>
                                            <th style={headerStyle} colSpan={2}>Amount</th>
                                            <th style={headerStyleRemarks}>Remarks</th>
                                        </tr>

                                        {
                                            values.typeB && <FieldArray name="typeB">
                                                {({ push, remove }) => <>
                                                    {values.typeB.filter((_, id) => id % 2 == 0).map((friend, index) => (<>
                                                        <tr>
                                                            <td style={cellStyle} rowSpan={3}>{index + 1}</td>
                                                            <td style={cellStyle} rowSpan={3}>{data['B'].find(x => x?.fieldId == friend?.fieldId)?.fieldMainName}</td>
                                                            <td style={cellStyleBold}>
                                                                {
                                                                    (data['B'][((index * 2))])?.fieldSubName
                                                                }
                                                            </td>
                                                            <td style={cellStyle} colSpan={2}>
                                                                {
                                                                    view ? <>
                                                                        {values?.typeB[index * 2].amount}
                                                                    </> : <>
                                                                        <Form.Control
                                                                            type="number"
                                                                            value={values?.typeB[index * 2].amount}
                                                                            name={`typeB[${index * 2}].amount`}
                                                                            onChange={(e) => {
                                                                                setFieldValue(e.target.name, e.target.value);
                                                                            }}
                                                                            placeholder="Enter a number"
                                                                        />
                                                                        <ErrorMessage className='text-danger' name={`typeB[${index * 2}].amount`} component="div" />
                                                                    </>
                                                                }
                                                            </td>
                                                            <td style={cellStyle}>
                                                                {
                                                                    view ? <>
                                                                        {values.typeB[index * 2].remarks}
                                                                    </> : <>
                                                                        <span> <b> Remaining characters : </b> {maxRemarksLength - (values.typeB[index * 2].remarks.length || 0)} </span>
                                                                        <Form.Control
                                                                            as="textarea"
                                                                            rows={3}
                                                                            maxLength={maxRemarksLength}
                                                                            value={values.typeB[index * 2].remarks}
                                                                            name={`typeB[${index * 2}].remarks`}
                                                                            onChange={(e) => {
                                                                                setFieldValue(e.target.name, e.target.value);
                                                                            }}
                                                                            className="form-control"
                                                                        />
                                                                        <ErrorMessage className='text-danger' name={`typeB[${index * 2}].remarks`} component="div" />
                                                                    </>
                                                                }
                                                            </td>
                                                        </tr>
                                                        <tr>
                                                            <td style={cellStyleBold}>
                                                                {
                                                                    (data['B'][((index * 2) + 1)])?.fieldSubName
                                                                }
                                                            </td>
                                                            <td style={cellStyle} colSpan={2}>
                                                                {
                                                                    view ? <>
                                                                        {values.typeB[(index * 2) + 1].amount}
                                                                    </> : <>
                                                                        <Form.Control
                                                                            type="number"
                                                                            value={values.typeB[(index * 2) + 1].amount}
                                                                            name={`typeB[${(index * 2) + 1}].amount`}
                                                                            onChange={(e) => {
                                                                                setFieldValue(e.target.name, e.target.value);
                                                                            }}
                                                                            placeholder="Enter a number"
                                                                        />
                                                                        <ErrorMessage className='text-danger' name={`typeB[${(index * 2) + 1}].amount`} component="div" />
                                                                    </>
                                                                }
                                                            </td>
                                                            <td style={cellStyle}>
                                                                {
                                                                    view ? <>
                                                                        {values.typeB[(index * 2) + 1].remarks}
                                                                    </> : <>
                                                                        <span> <b> Remaining characters : </b> {maxRemarksLength - (values.typeB[(index * 2) + 1].remarks.length || 0)} </span>
                                                                        <Form.Control
                                                                            as="textarea"
                                                                            rows={3}
                                                                            maxLength={maxRemarksLength}
                                                                            value={values.typeB[(index * 2) + 1].remarks}
                                                                            name={`typeB[${(index * 2) + 1}].remarks`}
                                                                            onChange={(e) => {
                                                                                setFieldValue(e.target.name, e.target.value);
                                                                            }}
                                                                            className="form-control"
                                                                        />
                                                                        <ErrorMessage className='text-danger' name={`typeB[${(index * 2) + 1}].remarks`} component="div" />
                                                                    </>
                                                                }
                                                            </td>
                                                        </tr>
                                                        <tr>
                                                            <td style={cellStyleBold}>Total</td>
                                                            <td style={cellStyle} colSpan={2}>
                                                                {
                                                                    view ? <>
                                                                        {parseFloat(values?.typeB[index * 2]?.amount) + parseFloat(values?.typeB[(index * 2) + 1]?.amount)}
                                                                    </> : <>
                                                                        <Form.Control
                                                                            type="number"
                                                                            disabled={true}
                                                                            value={parseFloat(values?.typeB[index * 2]?.amount) + parseFloat(values?.typeB[(index * 2) + 1]?.amount)}
                                                                            placeholder="Enter a number"
                                                                        />
                                                                    </>
                                                                }
                                                            </td>
                                                            <td style={cellStyle}>

                                                            </td>
                                                        </tr>
                                                    </>
                                                    ))}
                                                </>}
                                            </FieldArray>
                                        }

                                        <tr>
                                            <th colSpan={3} style={headerStyleLeft}></th>
                                            <th style={headerStyle}>Number</th>
                                            <th style={headerStyle}>Amount</th>
                                            <th style={headerStyleRemarks}>Remarks</th>
                                        </tr>

                                        {
                                            values.typeC && <FieldArray name="typeC">
                                                {({ push, remove }) => <>
                                                    {values.typeC.filter((_, id) => id % 2 == 0).map((friend, index) => (<>
                                                        <tr>
                                                            <td style={cellStyle} rowSpan={3}>{index + 1}</td>
                                                            <td style={cellStyle} rowSpan={3}>{data['C'].find(x => x?.fieldId == friend?.fieldId)?.fieldMainName}</td>
                                                            <td style={cellStyle}>
                                                                {
                                                                    (data['C'][(index * 2)])?.fieldSubName
                                                                }
                                                            </td>
                                                            <td>
                                                                {
                                                                    view ? <>
                                                                        {values?.typeC[index * 2].quantity}
                                                                    </> : <>
                                                                        <Form.Control
                                                                            type="number"
                                                                            value={values?.typeC[index * 2].quantity}
                                                                            name={`typeC[${index * 2}].quantity`}
                                                                            onChange={(e) => {
                                                                                setFieldValue(e.target.name, e.target.value);
                                                                            }}
                                                                            placeholder="Enter a number"
                                                                        />
                                                                        <ErrorMessage className='text-danger' name={`typeC[${index * 2}].quantity`} component="div" />
                                                                    </>
                                                                }
                                                            </td>
                                                            <td>
                                                                {
                                                                    view ? <>
                                                                        {values?.typeC[index * 2].amount}
                                                                    </> : <>
                                                                        <Form.Control
                                                                            type="number"
                                                                            value={values?.typeC[index * 2].amount}
                                                                            name={`typeC[${index * 2}].amount`}
                                                                            onChange={(e) => {
                                                                                setFieldValue(e.target.name, e.target.value);
                                                                            }}
                                                                            placeholder="Enter a number"
                                                                        />
                                                                        <ErrorMessage className='text-danger' name={`typeC[${index * 2}].amount`} component="div" />
                                                                    </>
                                                                }
                                                            </td>
                                                            <td>
                                                                {
                                                                    view ? <>
                                                                        {values?.typeC[index * 2].remarks}
                                                                    </> : <>
                                                                        <span> <b> Remaining characters : </b> {maxRemarksLength - (values?.typeC[index * 2].remarks.length || 0)} </span>
                                                                        <Form.Control
                                                                            as="textarea"
                                                                            rows={3}
                                                                            maxLength={maxRemarksLength}
                                                                            value={values?.typeC[index * 2].remarks}
                                                                            name={`typeC[${index * 2}].remarks`}
                                                                            onChange={(e) => {
                                                                                setFieldValue(e.target.name, e.target.value);
                                                                            }}
                                                                            className="form-control"
                                                                        />
                                                                        <ErrorMessage className='text-danger' name={`typeC[${index * 2}].remarks`} component="div" />
                                                                    </>
                                                                }
                                                            </td>
                                                        </tr>
                                                        <tr>
                                                            <td style={cellStyle}>
                                                                {
                                                                    (data['C'][(index * 2) + 1])?.fieldSubName
                                                                }
                                                            </td>
                                                            <td>
                                                                {
                                                                    view ? <>
                                                                        {values?.typeC[(index * 2) + 1].quantity}
                                                                    </> : <>
                                                                        <Form.Control
                                                                            type="number"
                                                                            value={values?.typeC[(index * 2) + 1].quantity}
                                                                            name={`typeC[${(index * 2) + 1}].quantity`}
                                                                            onChange={(e) => {
                                                                                setFieldValue(e.target.name, e.target.value);
                                                                            }}
                                                                            placeholder="Enter a number"
                                                                        />
                                                                        <ErrorMessage className='text-danger' name={`typeC[${(index * 2) + 1}].quantity`} component="div" />
                                                                    </>
                                                                }
                                                            </td>
                                                            <td>
                                                                {
                                                                    view ? <>
                                                                        {values?.typeC[(index * 2) + 1].amount}
                                                                    </> : <>
                                                                        <Form.Control
                                                                            type="number"
                                                                            value={values?.typeC[(index * 2) + 1].amount}
                                                                            name={`typeC[${(index * 2) + 1}].amount`}
                                                                            onChange={(e) => {
                                                                                setFieldValue(e.target.name, e.target.value);
                                                                            }}
                                                                            placeholder="Enter a number"
                                                                        />
                                                                        <ErrorMessage className='text-danger' name={`typeC[${(index * 2) + 1}].amount`} component="div" />
                                                                    </>
                                                                }
                                                            </td>
                                                            <td>
                                                                {
                                                                    view ? <>
                                                                        {values?.typeC[(index * 2) + 1].remarks}
                                                                    </> : <>
                                                                        <span> <b> Remaining characters : </b> {maxRemarksLength - (values?.typeC[(index * 2) + 1].remarks.length || 0)} </span>
                                                                        <Form.Control
                                                                            as="textarea"
                                                                            rows={3}
                                                                            maxLength={maxRemarksLength}
                                                                            value={values?.typeC[(index * 2) + 1].remarks}
                                                                            name={`typeC[${(index * 2) + 1}].remarks`}
                                                                            onChange={(e) => {
                                                                                setFieldValue(e.target.name, e.target.value);
                                                                            }}
                                                                            className="form-control"
                                                                        />
                                                                        <ErrorMessage className='text-danger' name={`typeC[${(index * 2) + 1}].remarks`} component="div" />
                                                                    </>
                                                                }
                                                            </td>
                                                        </tr>
                                                        <tr>
                                                            <td style={cellStyle}>Total</td>
                                                            <td>
                                                                {
                                                                    view ? <>
                                                                        {parseFloat(values?.typeC[index * 2]?.quantity) + parseFloat(values?.typeC[(index * 2) + 1]?.quantity)}
                                                                    </> : <>
                                                                        <Form.Control
                                                                            type="number"
                                                                            disabled={true}
                                                                            value={parseFloat(values?.typeC[index * 2]?.quantity) + parseFloat(values?.typeC[(index * 2) + 1]?.quantity)}
                                                                            placeholder="Enter a number"
                                                                        />
                                                                    </>
                                                                }
                                                            </td>
                                                            <td>
                                                                {
                                                                    view ? <>
                                                                        {parseFloat(values?.typeC[index * 2]?.amount) + parseFloat(values?.typeC[(index * 2) + 1]?.amount)}
                                                                    </> : <>
                                                                        <Form.Control
                                                                            type="number"
                                                                            disabled={true}
                                                                            value={parseFloat(values?.typeC[index * 2]?.amount) + parseFloat(values?.typeC[(index * 2) + 1]?.amount)}
                                                                            placeholder="Enter a number"
                                                                        />
                                                                    </>
                                                                }
                                                            </td>
                                                            <td>

                                                            </td>
                                                        </tr>
                                                    </>
                                                    ))}
                                                </>}
                                            </FieldArray>
                                        }

                                        <tr>
                                            <td>17</td>
                                            <td>Present Status of Work </td>
                                            <td colspan="4">
                                                {
                                                    view ? <>
                                                        {values?.status == 1 ? "Stalled" : "Restarted"}
                                                    </> : <>
                                                        <Field name='status' className='form-control' value={values?.status}>
                                                            {({ field, form }) => (
                                                                <Form.Select
                                                                    {...field}
                                                                    name='status'
                                                                    value={values?.status}
                                                                    className='form-control'
                                                                    onChange={(e) => {
                                                                        setFieldValue(e.target.name, e.target.value);
                                                                    }}
                                                                >
                                                                    <option value=''>--select--</option>
                                                                    <option value='1'>Stalled</option>
                                                                    <option value='2'>Restarted</option>
                                                                </Form.Select>
                                                            )}
                                                        </Field>
                                                        <ErrorMessage className='text-danger' name={`status`} component="div" />
                                                    </>
                                                }
                                            </td>
                                        </tr>

                                        <tr>
                                            <td colSpan={4}></td>
                                            <td>
                                                {/* <Button variant='btn btn-warning' type='reset'>Reset</Button> */}
                                            </td>
                                            <td>
                                                {
                                                    view ? <>

                                                    </> : <>
                                                        <Button variant='btn btn-primary' type='submit'>{values?.isEdit ? 'Update' : 'Submit'}</Button>
                                                    </>
                                                }
                                            </td>
                                        </tr>

                                    </tbody>
                                </table>

                            </div>

                        }

                    </form>
                )}
            </Formik>
        </>)

}
export default Item8iServiceForm;
