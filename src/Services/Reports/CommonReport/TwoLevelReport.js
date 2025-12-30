import React, { useEffect, useState } from 'react';
import FormHeader from '../../../Components/Header/FormHeader';
import { Button, Col, Container, Modal, Row } from 'react-bootstrap';
import StickyRowTopStrip from '../../../Components/utils/StickyRowTopStrip';
import masterService from '../../CommonServices/masterService';
import { MdClose } from 'react-icons/md';
import { PDF_ICON } from '../../CommonServices/commonFunctions';

const cmoStyle = { backgroundColor: "rgb(185, 185, 189)", fontWeight: "bold", textAlign: "center" }
const cmoStyleLeft = { backgroundColor: "rgb(185, 185, 189)", fontWeight: "bold", textAlign: "left" }
const centerStyle = { textAlign: "center" }
const TwoLevelReport = ({ code, isModal }) => {
    const itemCode = code || "2A";
    const [data, setData] = useState({});
    const [title, setTitle] = useState("TwoLevelReport");
    const [details, setDetails] = useState({});
    const [newData, setNewData] = useState([]);
    const [showModal, setShowModal] = useState(false);

    const getItemNameBySchemeName = (code) => {
        masterService.getItemNameBySchemeName(code).then(res => {
            setTitle(res.data)
        })
    }
    let serialNumber = 1;
    const getGrandTotal = (data) => {
        let tempData = data.filter(x => x.isCmo)
        let tempGTotal = {}
        tableKeys.forEach((_, id) => {
            tempGTotal[`col${id + 1}`] = 0
        })
        tempData.map(x => {
            tableKeys.forEach((_, id) => {
                tempGTotal[`col${id + 1}`] += x[`col${id + 1}`]
                tempGTotal[`col${id + 1}Status`] = x[`col${id + 1}Status`]
            })
        })
        tempGTotal[`item`] = data[0].item;
        console.log("xyz", tempData)
        console.log("xyz", tempGTotal)
        return <>
            {
                tableKeys.map((_, id) => <>
                    <td style={cmoStyle}>
                        <button
                            className='hover-color text-center'
                            type="button"
                            style={{ border: "none", backgroundColor: "transparent" }}
                            onClick={() => {
                                getItemDetails({
                                    item: tempGTotal?.item,
                                    cmo: null,
                                    dept: null,
                                    status: tempGTotal[`col${id + 1}Status`]
                                })
                            }}
                        >
                            {tempGTotal[`col${id + 1}`]}
                        </button>
                    </td>
                </>)
            }
        </>
    }

    ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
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
            let tempTotal = {}
            tableKeys.forEach((_, id) => {
                tempTotal[`col${id + 1}`] = 0
            })
            data.collect[x].map((y, index) => {

                tempTotal.col1 += y["completed"] + y["processedFoundFinancial"] + y["workInProgress"] + y["notStarted"]
                tempTotal.col2 += y["completed"]
                tempTotal.col3 += y["processedFoundFinancial"]
                tempTotal.col4 += y["workInProgress"]
                tempTotal.col5 += y["notStarted"]

                tempTotal.col1Status = [0, 1, 2, 9]
                tempTotal.col2Status = [9]
                tempTotal.col3Status = [2]
                tempTotal.col4Status = [1]
                tempTotal.col5Status = [0]

                tempRes.push({
                    slNo: (index + 1),
                    name: y?.deptName,
                    col1: y["completed"] + y["processedFoundFinancial"] + y["workInProgress"] + y["notStarted"],
                    col2: y["completed"],
                    col3: y["processedFoundFinancial"],
                    col4: y["workInProgress"],
                    col5: y["notStarted"],
                    col1Status: [0, 1, 2, 9],
                    col2Status: [9],
                    col3Status: [2],
                    col4Status: [1],
                    col5Status: [0],
                    item: itemCode,
                    cmo: null,
                    dept: y.deptId,
                })
            })
            res.push({
                slNo: (id + 1),
                name: x,
                ...tempTotal,
                isCmo: true,
                item: itemCode,
                cmo: data.collect[x][0].cmo,
                dept: null,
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

    const modalHeaders = [
        "S.No ",
        "Priority Subject ",
        "Gist of the proposal ",
        "e-File No",
        "Status of the Action Taken ",
        "Whether Action Completed"
    ];
    const modalKeys = [
        "slNo",
        "priorityItemDesc",
        "gistProposal",
        "efileNo",
        "actionTaken",
        "status",
    ];
    useEffect(() => {
        getPSDataForReport(itemCode)
        getItemNameBySchemeName(code);
    }, [code])
    ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

    const getItemDetails = (formData) => {
        masterService.getItemDetails(formData).then(res => {
            setDetails(res.data)
            setShowModal(true);
        })
    }
    const getSummaryPdf = (itemId) => {
        masterService.viewSchemeSummaryPdf(itemId).then(res => {
            if (res.data) {
                const url = window.URL.createObjectURL(new Blob([res.data], { type: "application/pdf" }));
                let tab = window.open();
                tab.location.href = url;
            }
        });
    };
    const getDetailsPdf = (itemId) => {
        masterService.downloandSchemePdf(`getItem${itemId}Pdf`).then(res => {
            if (res.data) {
                const url = window.URL.createObjectURL(new Blob([res.data], { type: "application/pdf" }));
                let tab = window.open();
                tab.location.href = url;
            }
        });
    };
    return (<>
        {
            isModal ? <></> : <>
                <FormHeader formHeading=""></FormHeader>
                <Container fluid className='outer-page-content-container-big-large-withoutstyle'>
                    <Row className='mb-4'>
                        <Col xs={12} sm={12}
                            md={12} lg={12} xl={12} xxl={12}
                            className="page-titlespacing mb-0 ">
                            <div
                                className="inner-herbpage-service-title-menu m-0">
                                <h1>{title}</h1>
                            </div>
                        </Col>
                    </Row>
                </Container>
            </>
        }

        <Container className={isModal ? "" : "outer-page-content-container-big-large"}>
            {
                isModal ? <></> : <StickyRowTopStrip />
            }
            {
                isModal ? <></> : <>
                    <>
                        <Row className='mb-2'>
                            <Col xs={12} sm={12} md={10} lg={10} xl={10} xxl={10} > </Col>

                            <Col xs={12} sm={12} md={1} lg={1} xl={1} xxl={1}>
                                <div className='d-flex justify-content-end align-items-center'>
                                    <Button
                                        variant="warning"
                                        onClick={() => {
                                            getSummaryPdf(code)
                                        }}
                                        size='sm'
                                    >
                                        <PDF_ICON /> &nbsp;
                                        Summary
                                    </Button>
                                </div>
                            </Col>
                            <Col xs={12} sm={12} md={1} lg={1} xl={1} xxl={1}>
                                <div className='d-flex justify-content-end align-items-center'>
                                    <Button
                                        variant="warning" size='sm'
                                        onClick={() => { getDetailsPdf(code) }}
                                    >
                                        <PDF_ICON /> &nbsp;
                                        Detailed
                                    </Button>
                                </div>
                            </Col>
                        </Row>
                    </>
                </>
            }
            <div className='daitable'>
                {
                    (data.names && data.collect) && <table className="table table-bordered table-hover" size="xl">
                        <thead>
                            <tr>
                                <th colSpan={tableHeaders.length || 7}>{title}</th>
                            </tr>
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
                                            {/* <tr>
                                                <td style={cmoStyle}> {x.slNo} </td>
                                                <td style={cmoStyleLeft}> {x.name} </td>
                                                {
                                                    tableKeys.map((_, id) => <>
                                                        <td style={cmoStyle}>
                                                            <span
                                                                className='hover-color text-center'
                                                                onClick={() => {
                                                                    getItemDetails({
                                                                        item: x?.item,
                                                                        cmo: x?.cmo,
                                                                        dept: x?.dept,
                                                                        status: x[`col${id + 1}Status`]
                                                                    })
                                                                }}
                                                            >
                                                                {x[`col${id + 1}`]}
                                                            </span>
                                                        </td>
                                                    </>)
                                                }
                                            </tr> */}
                                        </> : <>
                                            <tr>
                                                {/* <td style={centerStyle}> {x.slNo} </td> */}
                                                <td style={centerStyle}> {serialNumber++} </td>
                                                <td> {x.name} </td>
                                                {
                                                    tableKeys.map((_, id) => <>
                                                        <td style={centerStyle}>
                                                            <button
                                                                className='hover-color text-center'
                                                                type="button"
                                                                style={{ border: "none", backgroundColor: "transparent" }}
                                                                onClick={() => {
                                                                    console.log("xyz", x);

                                                                    getItemDetails({
                                                                        item: x?.item,
                                                                        cmo: x?.cmo,
                                                                        dept: x?.dept,
                                                                        status: x[`col${id + 1}Status`]
                                                                    })
                                                                }}
                                                            >
                                                                {x[`col${id + 1}`]}
                                                            </button>
                                                        </td>
                                                    </>)
                                                }
                                            </tr>
                                        </>
                                    }
                                </>)
                            }
                            <tr>
                                <td style={cmoStyle} colSpan={2}>
                                    <span>
                                        Grand Total
                                    </span>
                                </td>
                                {
                                    getGrandTotal(newData)
                                }
                            </tr>
                        </tbody>
                    </table>
                }
            </div>

            <CollectModal
                show={showModal}
                setShow={setShowModal}
                tableHeaders={modalHeaders}
                tableKeys={modalKeys}
                data={details}
                title={title}
            />
        </Container>

    </>)

}
export default TwoLevelReport;

const CollectModal = ({ show, setShow, tableHeaders, tableKeys, data }) => {
    return (
        <>
            <Modal
                size="xl"
                aria-labelledby="contained-modal-title-vcenter"
                centered
                show={show}
            >
                <Modal.Header>
                    <Col xs={12} sm={12} md={9} lg={9} xl={9} xxl={9}>
                        <Modal.Title> </Modal.Title>
                    </Col>
                    <Col xs={12} sm={12} md={3} lg={3} xl={3} xxl={3}>
                        <Button variant="danger" style={{ float: 'right' }} onClick={() => { setShow(false) }}>Close</Button>
                    </Col>

                </Modal.Header>

                <Modal.Body>
                    <Container className='outer-page-content-container-big-large-withoutstyle'>
                        {
                            (data.names && data.collect) && <>
                                {
                                    data.names.length == 0 ? <>
                                        <Row>
                                            <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                                                <h1 className='text-danger p-5' style={{ textAlign: "center" }}>No Data Found</h1>
                                            </Col>
                                        </Row>
                                    </> : <>
                                        <div className='daitable'>
                                            <table className="table table-bordered table-hover" size="xxl">
                                                <thead>
                                                    {
                                                        tableHeaders.map(x => <>
                                                            <th className='p-3'>{x}</th>
                                                        </>)
                                                    }
                                                </thead>
                                                <tbody>
                                                    {
                                                        data?.names.map((x, index) => <>
                                                            <tr>
                                                                <td colSpan={6} style={cmoStyleLeft}>
                                                                    <span >
                                                                        {x}
                                                                    </span>
                                                                </td>
                                                            </tr>
                                                            {
                                                                data.collect[x].map((y, index) => <>
                                                                    <tr>
                                                                        {
                                                                            tableKeys.map(z => <>
                                                                                <td> {y[z] || ""} </td>
                                                                            </>)
                                                                        }
                                                                    </tr>
                                                                </>)
                                                            }
                                                        </>)
                                                    }
                                                </tbody>
                                            </table>
                                        </div>
                                    </>
                                }
                            </>
                        }
                    </Container>
                </Modal.Body>
            </Modal>

        </>)
}