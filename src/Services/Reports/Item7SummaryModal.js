import React, { useEffect, useRef, useState } from 'react';
import { Button, Col, Container, Modal, Row } from "react-bootstrap";
import { MdClose } from 'react-icons/md';
import { useReactToPrint } from 'react-to-print';
import FormHeader from '../../Components/Header/FormHeader';
import StickyRowTopStrip from '../../Components/utils/StickyRowTopStrip';
import { PDF_ICON, showNotification } from '../CommonServices/commonFunctions';
import masterService from '../CommonServices/masterService';




const Item7SummaryModal = ({ show, setShow, code, heading, isNotModal, isModal }) => {
    const [data, setData] = useState({}

    );

    const [title1, setTitle] = useState("Item7SummaryModal");
    const getItemNameBySchemeName = (code) => {
        masterService.getItemNameBySchemeName(code).then(res => {
            setTitle(res.data)
        })
    }

    const getItem7Summary = (targetCode) => {
        if (targetCode != null)
            masterService.getItem7Summary(targetCode).then(res => {

                setData(res.data)
            })
    }
    useEffect(() => {
        getItem7Summary(code);
        getItemNameBySchemeName(code)
    }, [code])


    const getSummaryPdf = (key) => {

        masterService.viewItemSevenSummaryPdf(key)
            .then(res => {

                if (res.data) {

                    const url = window.URL.createObjectURL(new Blob([res.data],
                        { type: "application/pdf" }));
                    let tab = window.open();

                    tab.location.href = url;
                }
            });

    };
    const getDetailsPdf = (key) => {

        masterService.viewItemSevenDetailsPdf(key).then(res => {
            if (res.data) {
                const url = window.URL.createObjectURL(new Blob([res.data],
                    { type: "application/pdf" }));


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
                                className="">

                            </FormHeader>
                            <Container fluid
                                className='outer-page-content-container-big-large-withoutstyle'

                            >
                                <Row className='mb-4'>
                                    <Col xs={12}
                                        sm={12} md={12} lg={12}
                                        xl={12} xxl={12}
                                        className="page-titlespacing mb-0 ">
                                        <div className="inner-herbpage-service-title-menu m-0">
                                            <h1
                                                className=''>

                                                {title1}
                                            </h1>
                                        </div>
                                    </Col>
                                </Row>  </Container>
                        </>
                    }


                    <Container className={isModal ? "" : "outer-page-content-container-big-large"}>
                        {

                            isModal ? <>

                            </> : <StickyRowTopStrip />
                        }
                        {
                            isModal ? <>

                            </> : <>
                                <>
                                    <Row className='mb-2'>
                                        <Col xs={12}
                                            sm={12}
                                            md={10} lg={10}
                                            xl={10} xxl={10}
                                        >
                                        </Col>

                                        <Col

                                            xs={12} sm={12}
                                            md={1} lg={1}
                                            xl={1} xxl={1}>
                                            <div
                                                className='d-flex justify-content-end align-items-center'>
                                                <Button
                                                    variant="warning"
                                                    size='sm'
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
                                            <div

                                                className='d-flex justify-content-end align-items-center'>
                                                <Button
                                                    variant="warning"

                                                    size='sm'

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

                        <Item7SummaryContent
                            code={code}
                            heading={title1}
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
                            <Col xs={12} sm={12}
                                md={9} lg={9} xl={9} xxl={9}> <Modal.Title>{heading || ""}</Modal.Title> </Col>
                            <Col xs={12} sm={12} md={3} lg={3} xl={3} xxl={3}>
                                <Button variant="danger" style={{ float: 'right' }}
                                    onClick={() => { setShow(false) }}>Close
                                </Button>
                            </Col>
                        </Modal.Header>
                        <Modal.Body>
                            <Item7SummaryContent
                                code={code}
                                heading={title1}
                                data={data}
                            />
                        </Modal.Body>
                    </Modal >
                </>
            }
        </>
    )
}

const Item7SummaryContent = ({ code, heading, data }) => {


    const componentRef = useRef();

    const handlePrint = useReactToPrint(
        {
            content: () => componentRef?.current,
            documentTitle: heading,
            pageStyle: { size: 'A4' }
        });


    const [showModal, setShowModal] = useState(
        false);
    const [codes, setCodes] = useState({
        status: null,
        scheme: null,
        deptId: null
    })


    const getDetailsData = ({ scheme, status, deptId }) => {
        setCodes({
            scheme: scheme,
            status: status,
            deptId: deptId
        })
        setShowModal(true)
    }
    let serialNumber = 1;
    return (
        <>
            <Row className='mb-2'>
                <Col xs={12} sm={12} md={10} lg={10} xl={10}
                    xxl={10}>
                </Col>
                <Col
                    xs={12} sm={12} md={2} lg={2} xl={2} xxl={2}>
                    {/* <div className='d-flex justify-content-end align-items-center'>
                        <Button className='me-3' variant='outline-danger' onClick={() => {
                            handlePrint()
                        }}> <PDF_ICON />
                        </Button>
                    </div> */}
                </Col>
            </Row>
            <Container>
                <div className='daitable'
                    ref={componentRef}>
                    {
                        (data.length > 0) && <table
                            className="table table-bordered table-hover"
                            size="xl">
                            <thead>
                                <tr>
                                    <th colSpan={6}>{heading}</th>
                                </tr>
                                {
                                    code == '7A' ? <>
                                        <th className='p-3'>S.No.

                                        </th>
                                        <th className='p-3'>Institute</th>

                                        <th className='p-3'>Total</th>
                                        <th className='p-3'>Resolved</th>
                                        <th className='p-3'>Work In Progress</th>
                                        <th className='p-3'>Not Resolved</th>
                                    </> : <>
                                        <th className='p-3'>S.No.</th>
                                        <th className='p-3'>Project</th>

                                        <th className='p-3'>Total</th>
                                        <th className='p-3'>Started</th>
                                        <th className='p-3'>Pipeline</th>
                                        <th className='p-3'>Not Started</th>
                                    </>
                                }
                            </thead>
                            <tbody>

                                {
                                    code == '7A' ? <>
                                        {
                                            data.map((x, index) => <>
                                                <tr>
                                                    <td style={{ textAlign: "center" }}>{serialNumber++}</td>
                                                    <td>{`${x.institute}`}</td>
                                                    <td style={{ textAlign: "center" }}>
                                                        <button
                                                            className='hover-color'
                                                            type="button"
                                                            style={{ border: "none", backgroundColor: "transparent" }}
                                                            onClick={() => {
                                                                getDetailsData({
                                                                    scheme: code,
                                                                    status: [1, 2, 3, 4, 5, 6],
                                                                    deptId: x.scheme
                                                                })
                                                            }}>

                                                            {x.resolved +
                                                                x.workInProgress +
                                                                x.notResolved}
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
                                                                    status: [1, 4],
                                                                    deptId: x.scheme
                                                                })
                                                            }}>
                                                            {x.resolved}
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
                                                                    status: [2, 5],
                                                                    deptId: x.scheme
                                                                })
                                                            }}>
                                                            {x.workInProgress}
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
                                                                    status: [3, 6],
                                                                    deptId: x.scheme
                                                                })
                                                            }}>
                                                            {x.notResolved}
                                                        </button>
                                                    </td>
                                                </tr>
                                            </>)
                                        }
                                    </> : <>
                                        {
                                            data.map((x, index) => <>
                                                <tr>
                                                    {/* <td style={{ textAlign: "center" }}>{index + 1}</td> */}
                                                    <td style={{ textAlign: "center" }}>{serialNumber++}</td>
                                                    <td>{`${x.project}`}</td>
                                                    <td style={{ textAlign: "center" }}>
                                                        <button
                                                            className='hover-color'
                                                            type="button"
                                                            style={{ border: "none", backgroundColor: "transparent" }}
                                                            onClick={() => {
                                                                getDetailsData({
                                                                    scheme: code,
                                                                    status: [1, 2, 3, 4, 5, 6],
                                                                    deptId: x.scheme
                                                                })
                                                            }}>

                                                            {x.started +
                                                                x.pipeline +
                                                                x.notStarted}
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
                                                                    status: [1, 4],
                                                                    deptId: x.scheme
                                                                })
                                                            }}>
                                                            {x.started}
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
                                                                    status: [2, 5],
                                                                    deptId: x.scheme
                                                                })
                                                            }}>
                                                            {x.pipeline}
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
                                                                    status: [3, 6],
                                                                    deptId: x.scheme
                                                                })
                                                            }}>
                                                            {x.notStarted}
                                                        </button>
                                                    </td>
                                                </tr>
                                            </>)
                                        }
                                    </>
                                }
                                <tr>
                                    <td style={{ backgroundColor: "rgb(185, 185, 189)", fontWeight: "bold", textAlign: "center" }} colSpan={2}>Grand Total</td>
                                    {
                                        code == '7A' ? <>
                                            <>
                                                <td style={{ backgroundColor: "rgb(185, 185, 189)", fontWeight: "bold", textAlign: "center" }}>
                                                    <button
                                                        className='hover-color'
                                                        type="button"
                                                        style={{ border: "none", backgroundColor: "transparent" }}
                                                        onClick={() => {
                                                            getDetailsData({
                                                                scheme: code,
                                                                status: [1, 2, 3],
                                                                deptId: null
                                                            })
                                                        }}>
                                                        {
                                                            data.map((y, index) => (y?.resolved +
                                                                y?.workInProgress +
                                                                y?.notResolved)).reduce((i, j) => parseFloat(i) + parseFloat(j))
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
                                                                deptId: null
                                                            })
                                                        }}>

                                                        {
                                                            data.map((y, index) => y?.resolved).reduce((i, j) => parseFloat(i) + parseFloat(j))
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
                                                                status: [2],
                                                                deptId: null
                                                            })
                                                        }}>

                                                        {
                                                            data.map((y, index) => y?.workInProgress).reduce((i, j) => parseFloat(i) + parseFloat(j))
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
                                                                status: [3],
                                                                deptId: null
                                                            })
                                                        }}>

                                                        {
                                                            data.map((y, index) => y?.notResolved).reduce((i, j) => parseFloat(i) + parseFloat(j))
                                                        }
                                                    </button>
                                                </td>
                                            </>
                                        </> : <>
                                            <>
                                                <td style={{ backgroundColor: "rgb(185, 185, 189)", fontWeight: "bold", textAlign: "center" }}>
                                                    <button
                                                        className='hover-color'
                                                        type="button"
                                                        style={{ border: "none", backgroundColor: "transparent" }}
                                                        onClick={() => {
                                                            getDetailsData({
                                                                scheme: code,
                                                                status: [4, 5, 6],
                                                                deptId: null
                                                            })
                                                        }}>
                                                        {
                                                            data.map((y, index) => (y?.started +
                                                                y?.pipeline +
                                                                y?.notStarted)).reduce((i, j) => parseFloat(i) + parseFloat(j))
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
                                                                status: [4],
                                                                deptId: null
                                                            })
                                                        }}>

                                                        {
                                                            data.map((y, index) => y?.started).reduce((i, j) => parseFloat(i) + parseFloat(j))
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
                                                                status: [5],
                                                                deptId: null
                                                            })
                                                        }}>

                                                        {
                                                            data.map((y, index) => y?.pipeline).reduce((i, j) => parseFloat(i) + parseFloat(j))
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
                                                                status: [6],
                                                                deptId: null
                                                            })
                                                        }}>

                                                        {
                                                            data.map((y, index) => y?.notStarted).reduce((i, j) => parseFloat(i) + parseFloat(j))
                                                        }
                                                    </button>
                                                </td>
                                            </>
                                        </>
                                    }
                                </tr>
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

    const getPSDetailsDataForReportByScheme = (code, status) => {
        console.log("xyz", codes);
        if (code != null && status != null)
            masterService.getItem7DetailsForReportByScheme(code, status).then(res => {
                setData(res.data)
            })
    }

    const getPSDetailsDataForReportByDept = (code, deptId, status) => {
        console.log("xyz", codes);
        if (code != null && status != null)
            masterService.getItem7DetailsForReportByDept(code, deptId, status).then(res => {
                setData(res.data)
            })
    }

    const getPSDetailsDataForReport = ({ scheme, status, deptId }) => {
        if (deptId == null)
            getPSDetailsDataForReportByScheme(scheme, status);
        else if (deptId != null)
            getPSDetailsDataForReportByDept(scheme, deptId, status);
        else
            showNotification('error', "Unable to Fetch Data")
    }

    useEffect(() => {
        getPSDetailsDataForReport(codes);
        // getPSDetailsDataForReportByDept(codes.scheme, codes.deptId, codes.status);
        // getPSDetailsDataForReportByScheme('7A', [0, 1, 2, 9]);
    }, [codes])

    return (
        <>
            <div
                className='secondPop'>
                <Modal className='secondPopup' size="xl"

                    aria-labelledby="contained-modal-title-vcenter"
                    centered
                    show={show}
                >
                    <Modal.Header >
                        <Col xs={12} sm={12} md={9} lg={9} xl={9}
                            xxl={9} > <Modal.Title>{heading}</Modal.Title> </Col>
                        <Col xs={12} sm={12} md={3} lg={3} xl={3} xxl={3}  >
                            <Button variant="danger" style={{ float: 'right' }} onClick={() => { setShow(false) }}>
                                Close</Button>
                        </Col>
                    </Modal.Header>
                    <Modal.Body>
                        <Row className='mb-2'>
                            <Col xs={12} sm={12} md={10}
                                lg={10} xl={10} xxl={10}>
                            </Col>
                            <Col xs={12} sm={12} md={2} lg={2} xl={2} xxl={2}>
                                <div className='d-flex justify-content-end align-items-center'>
                                    <Button className='me-3' variant='outline-danger' onClick={() => {
                                        handlePrint()

                                    }}> <PDF_ICON /> </Button>
                                </div>
                            </Col></Row>

                        <Container>
                            <div ref={componentRef}
                            >
                                {
                                    (data.length > 0) && (
                                        <>
                                            <div
                                                className='daitable'>
                                                <table className="table table-bordered table-hover"
                                                    size="xl">
                                                    <thead>
                                                        <th className='p-3'>S.No </th>
                                                        <th className='p-3'>AP Reorganisation Issue</th>
                                                        <th className='p-3'>Started/Pipeline/Not Started

                                                        </th>
                                                        <th className='p-3'>Current Status</th>
                                                    </thead>

                                                    <tbody>
                                                        {
                                                            data.map((y, index) => <>
                                                                <tr>
                                                                    <td> {index + 1} </td>
                                                                    <td> {y?.scheme}. {y?.apReorgIssue} </td>
                                                                    <td> {y?.currentStatus} </td>
                                                                    <td> {y?.statusValue} </td>
                                                                </tr>
                                                            </>)

                                                        }
                                                    </tbody>
                                                </table>
                                            </div>
                                        </>)
                                }
                                {
                                    (data.length == 0) && <>
                                        <Row>
                                            <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                                                <h1 className='text-danger p-5' style={{ textAlign: "center" }}>No Data Found</h1>
                                            </Col>
                                        </Row>
                                    </>
                                }
                            </div>
                        </Container>
                    </Modal.Body>
                </Modal>
            </div>
        </>
    )
}

export default Item7SummaryModal;
