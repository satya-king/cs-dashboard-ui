import React, { useEffect, useRef, useState } from 'react';
import StickyRowTopStrip from '../../Components/utils/StickyRowTopStrip';
import { PDF_ICON, showNotification } from '../CommonServices/commonFunctions';
import masterService from '../CommonServices/masterService';
import { Button, Col, Container, Modal, Row } from "react-bootstrap";
import { MdClose } from 'react-icons/md';
import { useReactToPrint } from 'react-to-print';
import FormHeader from '../../Components/Header/FormHeader';


import { numberToLetter } from './ItemReportsHelper';


const Item6SummaryModal = ({ show, setShow, code, heading, isNotModal, isModal }) => {

    const [data, setData] = useState({});
    const [title, setTitle] = useState("Item7SummaryModal");

    const getItemNameBySchemeName = (code) => {
        masterService.getItemNameBySchemeName(code).then(res => {
            setTitle(res.data)
        })
    }

    const getItem6Summary = (targetCode) => {
        if (targetCode != null)
            masterService.getItem6Summary(targetCode).then(res => {
                console.log("xyz", res);
                setData(res.data)
            })
    }
    useEffect(() => {
        getItem6Summary(code);
        getItemNameBySchemeName(code)
    }, [code])


    const getDetailsPdf = (key) => {
        masterService.viewItem6DetailsPdf(key).then(res => {
            if (res.data) {
                const url = window.URL.createObjectURL(new Blob([res.data], { type: "application/pdf" }));
                let tab = window.open();
                tab.location.href = url;
            }
        });
    };
    const getSummaryPdf = (key) => {
        masterService.viewItem6SummaryPdf(key).then(res => {
            if (res.data) {
                const url = window.URL.createObjectURL(new Blob([res.data], { type: "application/pdf" }));
                let tab = window.open();
                tab.location.href = url;
            }
        });
    };
    return (
        <>
            {
                isNotModal ? <>
                    {
                        isModal ? <></> : <>
                            <FormHeader formHeading=""
                                className=""></FormHeader>
                            <Container fluid className='outer-page-content-container-big-large-withoutstyle'>
                                <Row className='mb-4'>
                                    <Col xs={12} sm={12} md={12} lg={12}
                                        xl={12} xxl={12}
                                        className="page-titlespacing mb-0 ">
                                        <div className="inner-herbpage-service-title-menu m-0">
                                            <h1 className=''>{title}

                                            </h1>
                                        </div>
                                    </Col>
                                </Row>  </Container>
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
                                        <Col xs={12} sm={12}
                                            md={10} lg={10} xl={10} xxl={10}
                                        >
                                        </Col>

                                        <Col xs={12} sm={12}
                                            md={1} lg={1} xl={1} xxl={1}>
                                            <div
                                                className='d-flex justify-content-end align-items-center'>
                                                <Button
                                                    variant="warning" size='sm'
                                                    onClick={() => {
                                                        getSummaryPdf(code)
                                                    }}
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
                        <Item6SummaryContent
                            code={code}
                            heading={title}
                            data={data}
                        />
                    </Container>
                </> : <>
                    <Modal
                        size="xl"
                        aria-labelledby="contained-modal-title-vcenter"
                        centered
                        show={show}
                    >
                        <Modal.Header >
                            <Col xs={12} sm={12} md={9}
                                lg={9} xl={9} xxl={9}> <Modal.Title>{heading || ""}</Modal.Title> </Col>
                            <Col xs={12} sm={12} md={3} lg={3} xl={3}
                                xxl={3}>
                                <Button variant="danger" style={{ float: 'right' }}
                                    onClick={() => { setShow(false) }}>Close
                                </Button>
                            </Col>
                        </Modal.Header>
                        <Modal.Body>
                            <Item6SummaryContent
                                code={code}
                                heading={title}
                                data={data}
                            />
                        </Modal.Body>
                    </Modal >
                </>
            }
        </>
    )
}

const Item6SummaryContent = ({ code, heading, data }) => {

    const componentRef = useRef();

    const handlePrint = useReactToPrint({
        content: () => componentRef?.current,
        documentTitle: heading,
        pageStyle: { size: 'A4' }
    });
    const [codes, setCodes] = useState({
        status: null,
        scheme: null,
        deptId: null
    })
    let serialNumber = 1;
    const [showModal, setShowModal] = useState(false);

    const getDetailsData = ({ scheme, status, deptId, cmo }) => {
        console.log('xyz', { scheme, status, deptId, cmo });

        setCodes({
            scheme: scheme,
            status: status,
            deptId: deptId,
            cmo: cmo
        })
        setShowModal(true)
    }

    const getCmoTotal = (data, key) => {
        return data.map(x => (x[key])).reduce((i, j) => parseFloat(i) + parseFloat(j))
    }

    const getGrandTotal = (data, key) => {
        return data.names.map(y => {
            return data.collect[y].map(x => (x[key])).reduce((i, j) => parseFloat(i) + parseFloat(j))
        }).reduce((i, j) => parseFloat(i) + parseFloat(j))
    }

    return (
        <>
            <Row className='mb-2'>
                <Col xs={12} sm={12} md={10} lg={10} xl={10}
                    xxl={10}>
                </Col>
                <Col xs={12} sm={12} md={2} lg={2} xl={2} xxl={2}>
                    {/* <div className='d-flex justify-content-end align-items-center'>
                        <Button className='me-3' variant='outline-danger'
                            onClick={() => {
                                handlePrint()

                            }}> <PDF_ICON /> </Button>
                    </div> */}
                </Col>
            </Row>
            <Container>
                <div className='daitable'
                    ref={componentRef}>
                    {
                        (data.names && data.collect) && <table
                            className="table table-bordered table-hover" size="xl">
                            <thead>
                                <tr>
                                    <th colSpan={6}>{heading}</th>
                                </tr>
                                <th className='p-3'>S.No.</th>
                                <th className='p-3'>Department</th>

                                <th className='p-3'>Total</th>
                                <th className='p-3'>Completed

                                </th>

                                <th className='p-3'>Work In Progress</th>
                                <th className='p-3'>Not Started

                                </th>
                            </thead>
                            <tbody>

                                {
                                    data.names.map((x, id) => <>
                                        {/* <tr>
                                            <td style={{
                                                backgroundColor: "rgb(185, 185, 189)",
                                                fontWeight: "bold", textAlign: "center"
                                            }}>{numberToLetter(id + 1)}</td>
                                            <td style={{ backgroundColor: "rgb(185, 185, 189)", fontWeight: "bold", textAlign: "left" }}>
                                                {x}
                                            </td>
                                            <td style={{
                                                backgroundColor: "rgb(185, 185, 189)",
                                                fontWeight: "bold", textAlign: "center"
                                            }
                                            }>
                                                <span
                                                    className='hover-color'
                                                    onClick={() => {
                                                        getDetailsData({
                                                            scheme: code,
                                                            status: [0, 1, 2, 9],
                                                            deptId: null,
                                                            cmo: data?.collect[x][0]?.cmo
                                                        })
                                                    }}>
                                                    {
                                                        getCmoTotal(data.collect[x], 'completed') +
                                                        getCmoTotal(data.collect[x], 'workInProgress') +
                                                        getCmoTotal(data.collect[x], 'notStarted')
                                                    }
                                                </span>
                                            </td>

                                            <td style={{ backgroundColor: "rgb(185, 185, 189)", fontWeight: "bold", textAlign: "center" }}>
                                                <span
                                                    className='hover-color'
                                                    onClick={() => {
                                                        getDetailsData({
                                                            scheme: code,
                                                            status: [9],
                                                            deptId: null,
                                                            cmo: data?.collect[x][0]?.cmo
                                                        })
                                                    }}>
                                                    {
                                                        getCmoTotal(data.collect[x], 'completed')
                                                    }
                                                </span>
                                            </td>
                                            <td style={{ backgroundColor: "rgb(185, 185, 189)", fontWeight: "bold", textAlign: "center" }}>
                                                <span
                                                    className='hover-color'
                                                    onClick={() => {
                                                        getDetailsData({
                                                            scheme: code,
                                                            status: [1],
                                                            deptId: null,
                                                            cmo: data?.collect[x][0]?.cmo
                                                        })
                                                    }}>
                                                    {
                                                        getCmoTotal(data.collect[x], 'workInProgress')
                                                    }
                                                </span>
                                            </td>

                                            <td style={{ backgroundColor: "rgb(185, 185, 189)", fontWeight: "bold", textAlign: "center" }}>
                                                <span
                                                    className='hover-color'
                                                    onClick={() => {
                                                        getDetailsData({
                                                            scheme: code,
                                                            status: [0],
                                                            deptId: null,
                                                            cmo: data?.collect[x][0]?.cmo
                                                        })
                                                    }}>
                                                    {
                                                        getCmoTotal(data.collect[x], 'notStarted')
                                                    }
                                                </span>
                                            </td>
                                        </tr> */}
                                        {
                                            data.collect[x].map((y, index) => <>
                                                <tr>
                                                    <td style={{ textAlign: "center" }}>{serialNumber++}</td>
                                                    {/* <td style={{ textAlign: "center" }}>{index + 1}</td> */}
                                                    <td>{`${y.deptName}`}</td>
                                                    <td style={{ textAlign: "center" }}>
                                                        <button
                                                            type="button"
                                                            style={{ border: "none", backgroundColor: "transparent" }}
                                                            className='hover-color'
                                                            onClick={() => {
                                                                getDetailsData({
                                                                    scheme: code,
                                                                    status: [0, 1, 9],
                                                                    deptId: y.deptId,
                                                                    cmo: null
                                                                })
                                                            }}>

                                                            {y.completed +
                                                                y.workInProgress +
                                                                y.notStarted}
                                                        </button>
                                                    </td>
                                                    <td style={{ textAlign: "center" }}>
                                                        <button
                                                            className='hover-color'
                                                            type="button"
                                                            style={{ border: "none", backgroundColor: "transparent" }}
                                                            onClick={() => {
                                                                getDetailsData({
                                                                    scheme: code,
                                                                    status: [9],
                                                                    deptId: y.deptId,
                                                                    cmo: null
                                                                })
                                                            }}>
                                                            {y.completed}
                                                        </button>
                                                    </td>
                                                    <td style={{ textAlign: "center" }}>
                                                        <button
                                                            className='hover-color'
                                                            type="button"
                                                            style={{ border: "none", backgroundColor: "transparent" }}
                                                            onClick={() => {
                                                                getDetailsData({
                                                                    scheme: code,
                                                                    status: [1],
                                                                    deptId: y.deptId,
                                                                    cmo: null
                                                                })
                                                            }}>
                                                            {y.workInProgress}
                                                        </button>
                                                    </td>
                                                    <td style={{ textAlign: "center" }}>
                                                        <button
                                                            className='hover-color'
                                                            type="button"
                                                            style={{ border: "none", backgroundColor: "transparent" }}
                                                            onClick={() => {
                                                                getDetailsData({
                                                                    scheme: code,
                                                                    status: [0],
                                                                    deptId: y.deptId,
                                                                    cmo: null
                                                                })
                                                            }}>
                                                            {y.notStarted}
                                                        </button>
                                                    </td>
                                                </tr>
                                            </>)
                                        }
                                    </>)
                                }
                                <tr>
                                    <td style={{ backgroundColor: "rgb(185, 185, 189)", fontWeight: "bold", textAlign: "center" }} colSpan={2}>Grand Total</td>
                                    {
                                        <>


                                            <td style={{ backgroundColor: "rgb(185, 185, 189)", fontWeight: "bold", textAlign: "center" }}>
                                                <button
                                                    className='hover-color'
                                                    type="button"
                                                    style={{ border: "none", backgroundColor: "transparent" }}
                                                    onClick={() => {
                                                        getDetailsData({
                                                            scheme: code,
                                                            status: [0, 1, 9],
                                                            deptId: null,
                                                            cmo: null
                                                        })
                                                    }}>
                                                    {
                                                        getGrandTotal(data, 'completed') +
                                                        getGrandTotal(data, 'workInProgress') +
                                                        getGrandTotal(data, 'notStarted')
                                                    }
                                                </button>
                                            </td>

                                            <td style={{ backgroundColor: "rgb(185, 185, 189)", fontWeight: "bold", textAlign: "center" }}>
                                                <button
                                                    className='hover-color'
                                                    type="button"
                                                    style={{ border: "none", backgroundColor: "transparent" }}
                                                    onClick={() => {
                                                        getDetailsData({
                                                            scheme: code,
                                                            status: [9],
                                                            deptId: null,
                                                            cmo: null
                                                        })
                                                    }}>
                                                    {
                                                        getGrandTotal(data, 'completed')
                                                    }
                                                </button>
                                            </td>
                                            <td style={{ backgroundColor: "rgb(185, 185, 189)", fontWeight: "bold", textAlign: "center" }}>
                                                <button
                                                    className='hover-color'
                                                    type="button"
                                                    style={{ border: "none", backgroundColor: "transparent" }}
                                                    onClick={() => {
                                                        getDetailsData({
                                                            scheme: code,
                                                            status: [1],
                                                            deptId: null,
                                                            cmo: null
                                                        })
                                                    }}>
                                                    {
                                                        getGrandTotal(data, 'workInProgress')
                                                    }
                                                </button>
                                            </td>

                                            <td style={{ backgroundColor: "rgb(185, 185, 189)", fontWeight: "bold", textAlign: "center" }}>
                                                <button
                                                    className='hover-color'
                                                    type="button"
                                                    style={{ border: "none", backgroundColor: "transparent" }}
                                                    onClick={() => {
                                                        getDetailsData({
                                                            scheme: code,
                                                            status: [0],
                                                            deptId: null,
                                                            cmo: null
                                                        })
                                                    }}>
                                                    {
                                                        getGrandTotal(data, 'notStarted')
                                                    }
                                                </button>
                                            </td>

                                        </>
                                    }
                                </tr >
                            </tbody>
                        </table>
                    }
                    <DetailsModal show={showModal} setShow={setShowModal} codes={codes} heading={heading} />
                </div>
            </Container>
        </>
    )
}

const DetailsModal = ({ show, setShow, codes, heading }) => {

    const [data, setData] = useState([]);
    const componentRef = useRef();

    const handlePrint = useReactToPrint({
        content: () => componentRef?.current,
        documentTitle: heading,
        pageStyle: { size: 'A4' }
    });

    const getItem6DetailsDataForReportByScheme = (code, status) => {
        console.log("xyz", codes);
        if (code != null && status != null)
            masterService.getItem6DetailsByStatus(code, status).then(res => {
                setData(res.data)
            })
    }

    const getItem6DetailsDataForReportByCmo = (code, cmo, status) => {
        console.log("xyz", codes);
        if (code != null && status != null)
            masterService.getItem6DetailsByStatusAndCmo(code, cmo, status).then(res => {
                setData(res.data)
            })
    }
    const getItem6DetailsDataForReportByDept = (code, deptId, status) => {
        console.log("xyz", codes);
        if (code != null && status != null)
            masterService.getItem6DetailsByStatusAndDept(code, deptId, status).then(res => {
                setData(res.data)
            })
    }

    const getItem6DetailsDataForReport = ({ scheme, cmo, status, deptId }) => {
        if (deptId == null && cmo == null)
            getItem6DetailsDataForReportByScheme(codes.scheme, codes.status);
        else if (deptId == null)
            getItem6DetailsDataForReportByCmo(codes.scheme, codes.cmo, codes.status);
        else if (cmo == null)
            getItem6DetailsDataForReportByDept(codes.scheme, codes.deptId, codes.status);
        else
            showNotification('error', "Unable to Fetch Data")
    }

    useEffect(() => {
        getItem6DetailsDataForReport(codes);
    }, [codes])

    return (
        <>
            <div className='secondPop'>
                <Modal className='secondPopup'
                    size="xl"
                    aria-labelledby="contained-modal-title-vcenter"
                    centered
                    show={show}
                >
                    <Modal.Header >
                        <Col xs={12} sm={12}
                            md={9} lg={9}

                            xl={9} xxl={9} > <Modal.Title>{heading}</Modal.Title> </Col>
                        <Col xs={12} sm={12} md={3} lg={3} xl={3} xxl={3}  >
                            <Button variant="danger" style={{ float: 'right' }
                            } onClick={() => {
                                setShow(false)

                            }}>Close
                            </Button>
                        </Col></Modal.Header>

                    <Modal.Body>
                        <Row
                            className='mb-2'>
                            <Col xs={12} sm={12}
                                md={10} lg={10} xl={10} xxl={10}>
                            </Col>
                            <Col xs={12} sm={12} md={2} lg={2} xl={2}
                                xxl={2}>
                                <div
                                    className='d-flex justify-content-end align-items-center'>
                                    <Button className='me-3'
                                        variant='outline-danger'
                                        onClick={() => {
                                            handlePrint()

                                        }}> <PDF_ICON />
                                    </Button>
                                </div>
                            </Col>
                        </Row>  <Container>

                            <div
                                ref={componentRef}>
                                {
                                    (data.names && data.collect) && (
                                        (data?.names?.length == 0) ?
                                            <>
                                                <Row>
                                                    <Col xs={12} sm={12}
                                                        md={12} lg={12} xl={12} xxl={12}>
                                                        <h1 className='text-danger p-5'
                                                            style={{ textAlign: "center" }}>No Data Found</h1>
                                                    </Col>
                                                </Row>
                                            </> : <>
                                                <div className='daitable'>
                                                    <table className="table table-bordered table-hover" size="xl">
                                                        <thead>
                                                            <th className='p-3'>S.No </th>
                                                            <th className='p-3'>Issue</th>
                                                            <th className='p-3'>Summary</th>
                                                            <th className='p-3'>Next Steps</th>
                                                            <th className='p-3'>Status</th>
                                                            <th className='p-3'>Action Taken</th>
                                                            <th className='p-3'>Remarks</th>
                                                        </thead>

                                                        <tbody>
                                                            {
                                                                data.names.map((x, id) => <>
                                                                    <tr>
                                                                        <td style={{ backgroundColor: "rgb(185, 185, 189)", fontWeight: "bold", textAlign: "left" }} colSpan={7}>{x}</td>
                                                                    </tr>
                                                                    {
                                                                        data.collect[x].map((y, index) => <>
                                                                            <tr>
                                                                                <td>{index + 1}</td>
                                                                                <td> {y?.issue} </td>
                                                                                <td> {y?.summary} </td>
                                                                                <td> {y?.nextSteps} </td>
                                                                                <td> {y?.status} </td>
                                                                                <td> {y?.actionTaken} </td>
                                                                                <td> {y?.remarks} </td>
                                                                            </tr>
                                                                        </>)
                                                                    }
                                                                </>)
                                                            }
                                                        </tbody>
                                                    </table>
                                                </div>
                                            </>)
                                }
                            </div>
                        </Container>
                    </Modal.Body>
                </Modal>
            </div>
        </>
    )
}


export default Item6SummaryModal;
