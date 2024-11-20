import { Button as ButtonAntD, Popconfirm } from "antd";
import * as FileSaver from "file-saver";
import { ErrorMessage, Field, Formik } from "formik";
import React, { useEffect, useState } from "react";
import { Button, Col, Container, Form, Row } from "react-bootstrap";
import Select from "react-select";
import XLSX from "sheetjs-style";
import * as Yup from "yup";
import DynamicTextBoxes from "./DynamicTextBoxes";
import StickyRowTopStrip from "../../Components/utils/StickyRowTopStrip";
import { checkFileSize, EXECEL_ICON, showNotification } from "../CommonServices/commonFunctions";
import masterService from "../CommonServices/masterService";
import FormHeader from "../../Components/Header/FormHeader";




const excelTemplateSms = (excelData, recordData, fileName) => {
  const fileType = "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;charset=UTF-8";
  const fileExtension = ".xlsx";

  let styles = {
    font: {
      name: "Calibri",
      sz: 14,
      bold: false,
      color: { rgb: "" },
    },
    alignment: {
      wrapText: true,
    },
    fill: {
      fgColor: { rgb: "e3dac9" },
    },
    border: {
      top: { style: "thin" },
      bottom: { style: "thin" },
      left: { style: "thin" },
      right: { style: "thin" },
    },
  };
  let aoa = [];
  aoa?.push([
    { v: "Sl. No.", t: "s", s: styles },
    { v: "Message", t: "s", s: styles },
    { v: "Mobile", t: "s", s: styles },
  ]);
  aoa?.push([1, , ,]);
  aoa?.push([2, , ,]);

  var ws = XLSX.utils.aoa_to_sheet(aoa);

  var wscols = [];
  var cols_width = 16; // Default cell width
  wscols.push({
    wch: 5,
  }); // Set 1stColumn @32 character wide
  wscols.push({
    wch: 60,
  }); // Set 1stColumn @32 character wide
  wscols.push({
    wch: 14,
  }); // Set 1stColumn @32 character wide
  ws["!cols"] = wscols;
  ws["!rows"] = [
    {
      hpx: 24,
    }, // "pixels" in row1
  ];

  var wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, fileName);

  const excelBuffer = XLSX.write(wb, { bookType: "xlsx", type: "array" });
  const data = new Blob([excelBuffer], { type: fileType });
  FileSaver.saveAs(data, fileName + fileExtension);
};
const makeExcel = () => {
  excelTemplateSms([], [], "Excel template for SMS");
};

const SendSms = (props) => {

  const { type, setFieldValue, values, template } = props;
  const style = { width: "97%" };

  const [mobile, setMobile] = useState({ sms: "", phNo: "" });
  // const mobileExcelInputRef = useRef(null);

  const [filter1Map, setFilter1Map] = useState([]);
  const [addFilter1Map, setAddFilter1Map] = useState({ category: "ALL" ,corpCatName: "ALL"});
  const [filter2Map, setFilter2Map] = useState([]);
  const [addFilter2Map, setAddFilter2Map] = useState({ deptName: "ALL" });
  const [filter3Map, setFilter3Map] = useState([]);
  const [addFilter3Map, setAddFilter3Map] = useState({ mobile: "ALL", corpName: "ALL", });

  const [categoryNames, setCategoryNames] = useState([]);
  const [categoryNamesUi, setCategoryNamesUi] = useState([]);
  const [departmentNames, setDepartmentNames] = useState([]);
  const [departmentNamesUi, setDepartmentNamesUi] = useState([]);
  const [mobileNosUi, setMobileNosUi] = useState([]);

  useEffect(() => {
  }, []);

  useEffect(() => {
    setAddFilter3Map({ mobile: "ALL", corpName: "ALL", });
    setMobileNosUi([]);
    if (categoryNames.length > 0 && departmentNames.length > 0) {
      masterService
        .getCorpMobileNoByCatAndDeptName({ categoryNames, departmentNames, })
        .then((res) => setFilter3Map(res?.data));
    }
   
  }, [categoryNames, departmentNames]);

  const uploadExcelFile = (event, setFieldValue) => {
    let allowedExtensions = ["xlsx"];

    if (event.currentTarget.files[0]) 
      {
      let uploadedFileExtension = event.currentTarget.files[0]?.name.split(".").pop();
      let checkFilesize = checkFileSize(event);

      if (allowedExtensions[0] === uploadedFileExtension.toLowerCase() && checkFilesize == false)
         {
        setFieldValue("customPayload", { file: event.currentTarget.files[0] });
      } 
      else 
      {
        showNotification("error", "Check file size and extension(xlsx)");
      } } };

   

 

//   const getCategory = () => {
//     masterService.getCategoryData().then((res) =>
//        {
//       setFilter1Map(res?.data);
//     }); };
 

  
  const [initialValues, setInitialValues] = useState(
    {
    senderType: "",
    templateType: "",
    operationType: "",
    customPayload: {},
    sampleSmsMobileNo: "",
  }
);
  const [currentTemplate, setCurrentTemplate] = useState({});
  const [allTemplate, setAllTemplate] = useState("");
  const TEMPLATE_TYPES = [
    { id: "CDAC", type: "CDAC" },
    { id: "STRIKER", type: "SMS Striker" },
  ];
  const OPERATION_TYPES = [
    { id: 4, type: "SMS By Query (Custom)" },
    { id: 5, type: "SMS To Mobiles - Excel" },
  ];


  const onClickConfirm = (values, resetForm) => {
    // sendSmsMain(values, "false");
  };

  const sendSmsMain = (values, isSample, isAlertSmsForDuePayment) => {

    console.log("Form Values", values);


    const newValues = {
      templateType: values.templateType,
      senderType: values.senderType,
      operationType: values.operationType,
      customPayload: values.customPayload,
      sampleSmsMobileNo: values.sampleSmsMobileNo,
      templateText: currentTemplate.regiteredTemplate,
      isSample,
    };

    var isExcelUpload = "false";
    var query = "";
    var phoneNo = [];
    var variables = [];
    var smsExcelFileDetails = null;

    const formData = new FormData();

    formData.append("isSample", newValues.isSample);
    formData.append("smsChannel", newValues.senderType);
    formData.append("mobileNo", newValues.sampleSmsMobileNo);
    formData.append("templateId", newValues.templateType);
    formData.append("smsText", newValues.templateText ? newValues.templateText : "X");

    if (parseInt(newValues.operationType) === 4) {
      query = newValues.customPayload.query ? newValues.customPayload.query : "";
    }
    if (parseInt(newValues.operationType) === 5) {
      isExcelUpload = "true";
      smsExcelFileDetails = newValues.customPayload.file;
      formData.append("smsExcelFileDetails", smsExcelFileDetails);
    }

    formData.append("query", query);
    formData.append("isExcelUpload", isExcelUpload);
    formData.append("phoneNo", phoneNo);
    formData.append("variables", variables);

    masterService.sendSms(formData).then((res) => {
      if (res?.data?.status === "success") {
        showNotification("success", res?.data?.message);
      } else if (res?.data?.status === "error") {
        showNotification("error", res?.data?.message);
      }
    });


  };

  return (
    <>
      <div>
        <FormHeader formHeading=""></FormHeader>

        <Container className="outer-page-content-container-big-large-withoutstyle">
          <Row className="mb-4 pb-4">
            <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12} className="page-titlespacing mb-0 ">
              <div className="inner-herbpage-service-title-menu m-0">
                <h1 className="">SMS Form</h1>
              </div>
            </Col>
          </Row>
        </Container>

        <Container className="outer-page-content-container-big-large">
          <StickyRowTopStrip />
          <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
            <div className="inner-herbpage-service-title-sub p-4 pt-0 pb-0 mt-3 mb-5">
              <h1 style={{ paddingtop: "!important" }}>Send SMS</h1>
            </div>
          </Col>

          <Col className="px-4">
            <Formik
              initialValues={initialValues}
              enableReinitialize={true}
              validationSchema={Yup.object().shape({
                templateType: Yup.string().required("Template Type Required"),
                senderType: Yup.string().required("Sender Type Required"),
                operationType: Yup.string().required("Operation Type Required"),
              })}
              onSubmit={(values, { resetForm }) => {
                onClickConfirm(values, resetForm);
                // console.log(values);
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


                  <Row>


                    <Col xs={12} sm={12} md={12} lg={2} xl={2} xxl={2} className="">
                      <label htmlFor="senderType">&nbsp;&nbsp;&nbsp;<b>Sender Type:</b><span style={{ color: "red" }}>*</span></label>
                      <div className="mx-2">
                        <Field name="senderType" className="form-control">
                          {({ field, form }) => (
                            <Form.Select
                              {...field}
                              name="senderType"
                              className="form-control"
                              value={values?.senderType}
                              onChange={(e) => {
                                setCurrentTemplate({});

                                masterService
                                  .getTemplateBySenderType({ senderType: e.target.value })
                                  .then((res) => { setAllTemplate(res?.data); });

                                setFieldValue(e.target.name, e.target.value);
                                setFieldValue("templateType", "");
                                setFieldValue("operationType", "");
                              }}
                            >
                              <option value="">--select--</option>
                              {
                                TEMPLATE_TYPES.map(({ id, type }, i) => (<option key={i} value={id} label={type} />))
                              }
                            </Form.Select>
                          )}
                        </Field>
                        <small className="text-danger form-text"><ErrorMessage name="senderType" /></small>
                      </div>
                    </Col>


                    <Col xs={12} sm={12} md={12} lg={10} xl={10} xxl={10} className="">
                      <label htmlFor="templateType">&nbsp;&nbsp;&nbsp;<b>Template Type:</b><span style={{ color: "red" }}>*</span></label>
                      <div className="mx-2">
                        <Field name="templateType" className="form-control">
                          {({ field, form }) => (
                            <Form.Select
                              {...field}
                              name="templateType"
                              className="form-control"
                              disabled={allTemplate.length < 1}
                              value={values?.templateType}
                              onChange={(e) => {
                                var x = allTemplate.filter((y) => parseInt(y.templateId) === parseInt(e.target.value))[0];
                                setCurrentTemplate(x);
                                setFieldValue(e.target.name, e.target.value);
                                setFieldValue("operationType", "");
                              }}
                            >
                              <option value="">--select--</option>
                              {
                                allTemplate.length > 0
                                  ? allTemplate.map((x, i) => (<option key={i} value={x.templateId} label={x.regiteredTemplate} />))
                                  : ""
                              }
                            </Form.Select>
                          )}
                        </Field>
                      </div>
                    </Col>{" "}



                    <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12} className="mt-0 d-flex justify-content-center align-items-center">
                      <div
                        className="mt-5 my-5 border d-flex justify-content-center align-items-center"
                        style={{ minHeight: "150px", height: "150px", width: "97%", }}
                      >
                        <span style={{ textAlign: "center", fontSize: "1.5rem" }}>
                          {currentTemplate?.regiteredTemplate}
                        </span>
                      </div>
                    </Col>




                    <Col xs={12} sm={12} md={12} lg={4} xl={4} xxl={4} className="page-titlespacing mb-0 mt-0 pt-0">
                      <label>&nbsp;&nbsp;&nbsp;<b>SMS Type:</b><span style={{ color: "red" }}>*</span></label>
                      <div className="mx-2">
                        <Field name="operationType" className="form-control">
                          {({ field, form }) => (
                            <Form.Select
                              {...field}
                              value={values?.operationType}
                              onChange={(e) => {
                                setFieldValue(e.target.name, e.target.value);
                              }}
                            >
                              <option value="">--select--</option>
                              {
                                OPERATION_TYPES.map(({ id, type }, i) => (<option key={i} value={id} label={type} />))
                              }
                            </Form.Select>
                          )}
                        </Field>
                      </div>{" "}
                    </Col>



                    <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12} className="page-titlespacing mb-0  mt-0 pt-0">
                      <div>


                        {values.operationType != "" ? (
                          <>
                            <div style={{ backgroundColor: "white" }}>
                              <div className="d-flex justify-content-center align-items-center">
                                <div style={style}>


                                
                                  {values.operationType == 4 ? (
                                    <>
                                      {/* <h1>Textarea - Query</h1> */}
                                      <Col>
                                        <Form.Group>
                                          <Form.Label>
                                            Enter Query in following format{" "}
                                            <span style={{ color: "red" }}>*</span>:
                                            <span>
                                              &nbsp;&nbsp;&nbsp;&nbsp; '<b>Message Template</b>' as{" "}
                                              <b style={{ color: "red" }}>msg</b>, '<b>XXXX XXXX XX</b>'
                                              as <b style={{ color: "red" }}>mobile </b>
                                            </span>
                                          </Form.Label>
                                          <Form.Control
                                            name="queryString"
                                            as="textarea"
                                            onChange={(e) => {
                                              setFieldValue("customPayload", { query: e.target.value });
                                            }}
                                            rows={3}
                                            maxLength={1000}
                                          />
                                        </Form.Group>
                                      </Col>
                                    </>
                                  ) : (
                                    <></>
                                  )}
                                  {values.operationType == 5 ? (
                                    <>


                                      <Row>
                                        <Col xs={12} sm={12} md={12} lg={3} xl={3} xxl={3} className="d-flex justify-content-start align-items-end">
                                          {" "}
                                          <Form.Group className="mb-3">
                                            <Form.Label></Form.Label>

                                            <ButtonAntD
                                              variant=""
                                              size="large"
                                              className="btn btn-link text-decoration-none"
                                              onClick={() => makeExcel()}
                                            >
                                              <EXECEL_ICON size={25} className="text-success" />
                                              &nbsp;&nbsp;Download Excel Template
                                            </ButtonAntD>
                                          </Form.Group>
                                        </Col>
                                        <Col xs={12} sm={12} md={12} lg={9} xl={9} xxl={9} className="d-flex justify-max-content-width">
                                          <Form.Group className="mb-3">
                                            <label><b>Upload Excel</b><span className="text-danger">*</span></label>
                                            <input
                                              name="uploadExcel"
                                              type="file"
                                              onChange={(event) => { uploadExcelFile(event, setFieldValue); }}
                                              className={"form-control"}
                                            />
                                          </Form.Group>
                                        </Col>


                                      </Row>
                                    </>
                                  ) : (
                                    <></>
                                  )}
                                </div>
                              </div>

                              <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12} className="page-titlespacing mb-0  mt-5 pt-0">
                                <Row className="mt-5">
                                  <label>
                                    <b>Test SMS Mobile</b>
                                  </label>
                                  <Col xs={12} sm={12} md={12} lg={3} xl={3} xxl={3} className="mb-3 d-flex justify-content-end">
                                    <Field
                                      type="text"
                                      className="form-control"
                                      name="sampleSmsMobileNo"
                                      style={{ width: "20rem" }}
                                      onChange={(e) => { setFieldValue(e.target.name, e.target.value); }}
                                      value={values.sampleSmsMobileNo}
                                    />
                                  </Col>


                                  <Col xs={12} sm={12} md={12} lg={9} xl={9} xxl={9} className="mb-3 d-flex justify-content-between">
                                    <Button
                                      className="btn btn-primary"
                                      onClick={() => {
                                        sendSmsMain(values, "true", "false");
                                      }}
                                    >
                                      Send Test SMS
                                    </Button>
                                    <Popconfirm
                                      //placement="rightTop"
                                      title={"Are you sure want to Send SMS?"}
                                      onConfirm={() => {
                                        sendSmsMain(values, "false", "false");
                                      }}
                                      okText="Yes"
                                      cancelText="No"
                                    >
                                      <Button
                                        type="submit"
                                        className=" btn btn-primary"
                                      // disabled={}
                                      >
                                        Send SMS
                                      </Button>
                                    </Popconfirm>{" "}
                                  </Col>
                                </Row>
                              </Col>

                            </div>{" "}


                          </>
                        ) : (
                          <></>
                        )}
                      </div>
                    </Col>
                  </Row>

                  <hr />
                </form>
              )}
            </Formik>
          </Col>
        </Container>
      </div>
    </>
  );
};
export default SendSms;

