import React, { useEffect, useState } from 'react';
import FormHeader from '../../../Components/Header/FormHeader';
import { Col, Container, Row } from 'react-bootstrap';
import StickyRowTopStrip from '../../../Components/utils/StickyRowTopStrip';
import masterService from '../../CommonServices/masterService';

const TwoLevelReport = () => {
    const title = "TwoLevelReport"
    const [data, setData] = useState({});
    const [newData, setNewData] = useState([]);
    const cmoStyle = { backgroundColor: "rgb(185, 185, 189)", fontWeight: "bold", textAlign: "center" }
    const cmoStyleLeft = { backgroundColor: "rgb(185, 185, 189)", fontWeight: "bold", textAlign: "left" }
    const centerStyle = { textAlign: "center" }
    const getGrandTotal = (data) => {
        let tempData = data.filter(x => x.isCmo)
        let tempGTotal = {}
        tableKeys.forEach((_, id) => {
            tempGTotal[`col${id + 1}`] = 0
        })
        tempData.map(x => {
            tableKeys.forEach((_, id) => {
                tempGTotal[`col${id + 1}`] += x[`col${id + 1}`]
            })
        })
        console.log("xyz", tempData)
        console.log("xyz", tempGTotal)
        return <>
            {
                tableKeys.map((_, id) => <>
                    <td style={cmoStyle}> {tempGTotal[`col${id + 1}`]} </td>
                </>)
            }
        </>
    }

    ////////////////////////////////////////////////////////////////////////////////////////////////
    const getPSDataForReport = (targetCode) => {
        if (targetCode != null)
            masterService.getPSDataForReport(targetCode).then(res => {
                setData(res.data)
                normalizeData(res.data)
            })
    }
    const normalizeData = (data) => {
        let res = [];
        data.names.map((x, id) => {
            let tempRes = []
            let tempTotal = {
                col1: 0,
                col2: 0,
                col3: 0,
                col4: 0,
                col5: 0,
            }
            data.collect[x].map((y, index) => {

                tempTotal.col1 += y["completed"] + y["processedFoundFinancial"] + y["workInProgress"] + y["notStarted"]
                tempTotal.col2 += y["completed"]
                tempTotal.col3 += y["processedFoundFinancial"]
                tempTotal.col4 += y["workInProgress"]
                tempTotal.col5 += y["notStarted"]

                tempRes.push({
                    slNo: (index + 1),
                    name: y?.deptName,
                    col1: y["completed"] + y["processedFoundFinancial"] + y["workInProgress"] + y["notStarted"],
                    col2: y["completed"],
                    col3: y["processedFoundFinancial"],
                    col4: y["workInProgress"],
                    col5: y["notStarted"],
                })
            })
            res.push({
                slNo: (id + 1),
                name: x,
                ...tempTotal,
                isCmo: true
            })
            res.push(...tempRes)
        })
        console.log('xyz', res);
        setNewData(res)
    }
    const tableHeaders = [
        "S.No.",
        "Name",
        "Total",
        "Completed",
        "Processed & Found Financial",
        "Work In Progress",
        "Not Started"
    ];
    const tableKeys = [
        "total",
        "completed",
        "processedFoundFinancial",
        "workInProgress",
        "notStarted"
    ];
    useEffect(() => {
        getPSDataForReport("2A")
    }, [])
    ////////////////////////////////////////////////////////////////////////////////////////////////

    return (<>
        <FormHeader formHeading=""></FormHeader>
        <Container fluid className='outer-page-content-container-big-large-withoutstyle'>
            <Row className='mb-4'>
                <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12} className="page-titlespacing mb-0 ">
                    <div className="inner-herbpage-service-title-menu m-0">
                        <h1 className=''>{title}</h1>
                    </div>
                </Col>
            </Row>
        </Container>
        <Container className="outer-page-content-container-big-large">
            <StickyRowTopStrip />

            <div className='daitable'>
                {
                    (data.names && data.collect) && <table className="table table-bordered table-hover" size="xl">
                        <thead>
                            {
                                tableHeaders.map(x => <>
                                    <th className='p-3'>{x}</th>
                                </>)
                            }
                        </thead>
                        <tbody>
                            {
                                newData.map((x, id) => <>
                                    {
                                        x?.isCmo ? <>
                                            <tr>
                                                <td style={cmoStyle}> {x.slNo} </td>
                                                <td style={cmoStyleLeft}> {x.name} </td>
                                                {
                                                    tableKeys.map((_, id) => <>
                                                        <td style={cmoStyle}> {x[`col${id + 1}`]} </td>
                                                    </>)
                                                }
                                            </tr>
                                        </> : <>
                                            <tr>
                                                <td style={centerStyle}> {x.slNo} </td>
                                                <td> {x.name} </td>
                                                {
                                                    tableKeys.map((_, id) => <>
                                                        <td style={centerStyle}> {x[`col${id + 1}`]} </td>
                                                    </>)
                                                }
                                            </tr>
                                        </>
                                    }
                                </>)
                            }
                            <tr>
                                <td style={cmoStyle} colSpan={2}>Grand Total</td>
                                {
                                    getGrandTotal(newData)
                                }
                            </tr>
                        </tbody>
                    </table>
                }
            </div>
        </Container>

    </>)

}
export default TwoLevelReport;