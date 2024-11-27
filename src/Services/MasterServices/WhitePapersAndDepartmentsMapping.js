import React, { useEffect } from "react";
import { Button, Col, Container, Row, Table } from "react-bootstrap";
import FormHeader from "../../Components/Header/FormHeader";
import StickyRowTopStrip from "../../Components/utils/StickyRowTopStrip";
import masterService from "../CommonServices/masterService";
import useSelection from "antd/es/table/hooks/useSelection";
import { useState } from "react";
import { showNotification } from "../CommonServices/commonFunctions";

const WhitePapersAndDepartmentsMapping = () => {
    const [whitePapersData, setWhitePapersData] = useState([])
    const [whitePapers, setWhitePapers] = useState('')
    const [show, setShow] = useState(false)
    const [departmentData, setDepartmentData] = useState([])
    useEffect(() => {
        masterService.getwhitePaperMstData().then(res => {
            setWhitePapersData(res?.data);
        })
    }, [])

    const onChangeData = (whitepaperId) => {
        masterService.getWhitePapersAndDepartmentMapping(whitepaperId).then(res => {
            setDepartmentData(res?.data)
            setShow(true)
        })
    }
    const handleSelect = (e, i, item) => {
        let dataArray = [...departmentData]
        console.log("array dfgfstatus----", dataArray[i]["status"])
        console.log("item cvcv----", item)
        dataArray[i]["status"] = e.target.checked
        setDepartmentData(dataArray);
        console.log("arrayvcxv123---", dataArray)
    }

    const onClickSaveDepartmentData = () => {
        let tableData = departmentData?.filter(it => it?.status === true)
        if (tableData?.length <= 0) {
            showNotification("error", "Please Select Atleast One Field")
            return;
        }
        else {
            masterService.saveWhitePapersAndDepartmentMapping(tableData,whitePapers).then(response => {
                if (response?.data?.status === 'success') {
                    showNotification('success', response?.data?.message)
                    onChangeData(whitePapers)
                }
                else if (response?.data?.status === 'error') {
                    showNotification("error", response?.data?.message)
                }
            }
            )
        }
    }
    return (
        <>
            <FormHeader />
            <Container fluid className='outer-page-content-container-big-large-withoutstyle'>
                <Row className='mb-4'>
                    <Col xs={12} sm={12} md={12} lg={12} 
                    xl={12} xxl={12} 
                    className="page-titlespacing mb-0 ">
                        <div className="inner-herbpage-service-title-menu m-0">
                            <h1>White Papers And Department Mapping</h1>
                        </div>
                    </Col>
                </Row>  </Container>
          

            <Container 
            className="outer-page-content-container-big-large ">
                <StickyRowTopStrip />
                <Row className='my-3'>
                    <Col xs={12} sm={12} md={4} lg={4} xl={4} 
                    xxl={4}>
                        <label htmlFor="review">White Papers: <span className="text-danger">*</span>
                        </label>
                        <select className={"form-control"} value={whitePapers}
                            onChange={(e) => {
                                const { name, value } = e.target
                                setWhitePapers(e.target.value)
                                onChangeData(e?.target?.value)

                            }}
                        >
                            <option value="">Select</option>
                            {whitePapersData?.map((option, i) => (
                                <option key={i} value={option?.whitePaperId}>{option?.whitePaperName}</option>
                            ))} </select>
                       
                    </Col>
                </Row>
                <Row className='my-3'>
                    <Col xs={12} sm={12} md={12} lg={12} 
                    xl={12} xxl={12}>
                        {departmentData?.length > 0 &&
                            <>
                                <div className='notes-scroll daitable'>
                                    < Table className="table table-striped table-bordered table-hover ">
                                        <thead>
                                            <tr>
                                                <th>S.No</th>
                                                <th style={{ textAlign: 'left' }}>Department Name</th>
                                                <th>Action</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {departmentData?.map((item, i) => (

                                                <tr key={i}>
                                                    <td style={{ textAlign: 'center' }}>{i + 1}</td>
                                                    <td style={{ textAlign: 'left' }}>
                                                        {item?.deptName}
                                                    </td>
                                                    <td style={{ textAlign: 'center' }}><input type="checkbox" 
                                                    name='status' checked={item?.status}
                                                        onChange={(e) => {
                                                            handleSelect(e, i, item)
                                                        }  } /></td>
                                                      
                                                   
                                                </tr>
                                            ))}
                                        </tbody> </Table>
                                   
                                </div>
                            </>
                        }
                    </Col>
                </Row>

                {show &&
                    <Row className='mt-3'>
                        <div className='d-flex justify-content-end'>
                            <Col xs={12} sm={12} md={9} lg={9} xl={9} xxl={9}>
                            </Col>
                            <Col xs={12} sm={12} md={2} lg={2} xl={2}
                            xxl={2} style={{ textAlign: "right" }}>
                                <Button type="button"
                                 size='sm'
                                    className='sub-dis-button'
                                    onClick={() => onClickSaveDepartmentData()} variant="success" > Update
                                </Button>
                            </Col>  </div>
                      

                    </Row>}

            </Container>

        </>
    )
}
export default WhitePapersAndDepartmentsMapping;