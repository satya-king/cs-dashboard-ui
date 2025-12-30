import { Field, Formik } from 'formik';
import React, { useEffect, useRef, useState } from 'react';
import RTableCustom from '../Tables/RTableCustom';
import { useReactToPrint } from 'react-to-print'
import { MdClose } from 'react-icons/md';
import REGTable from '../Tables/RegularTable';
import { schemesColumns } from './COlumns';
import { numberToLetter } from './ItemReportsHelper';
import { Button, Col, Container, Form, Modal, Row, Table } from "react-bootstrap";
import * as Yup from 'yup';
import FormHeader from '../../Components/Header/FormHeader';
import { PDF_ICON, showNotification, VIEW_ICON } from '../CommonServices/commonFunctions';
import masterService from '../CommonServices/masterService';
import StickyRowTopStrip from '../../Components/utils/StickyRowTopStrip';



const PSWiseReport = () => {

    const [showModal, setShowModal] = useState(false);
    const [code, setCode] = useState(null);
    const [heading, setHeading] = useState(null);

    const [smallData, setSmallData] = useState([]);
    const [smallModal, setSmallModal] = useState(false);

    const [data, setData] = useState([]);

    useEffect(() => {
        masterService.getPdfSchemeItems().then(res => {
            setData(res.data.map(x => ({
                item: x?.itemName + ' - ' + x?.itemDescription,
                action: `getItem${x?.itemName}Pdf`,
                action2: x?.itemName,
                action3: x?.itemName,
            })));
        });
    }, []);

    const getCombinedPdf = (url) => {
        masterService.viewSchemeCombinedPdf(url).then(res => {
            if (res.data) {
                const url = window.URL.createObjectURL(new Blob([res.data], { type: "application/pdf" }));
                let tab = window.open();
                tab.location.href = url;
            }
        });
    };

    const getPdf = (url) => {
        masterService.downloandSchemePdf(url).then(res => {
            if (res.data) {
                const url = window.URL.createObjectURL(new Blob([res.data], { type: "application/pdf" }));
                let tab = window.open();
                tab.location.href = url;
            }
        });
    };

    const getSummaryPdf = (key) => {
        masterService.viewSchemeSummaryPdf(key).then(res => {
            if (res.data) {
                const url = window.URL.createObjectURL(new Blob([res.data], { type: "application/pdf" }));
                let tab = window.open();
                tab.location.href = url;
            }
        });
    };

    const performAction = (item) => {
        setCode(item?.action3);
        setHeading(item?.item);
        setShowModal(true);
    }

    const getPSWiseDetailsByScheme = (item) => {
        setHeading(item?.item);
        masterService.getPSWiseDetailsByScheme(item?.action3).then(res => {
            setSmallData(res?.data)
            setSmallModal(true)
        })
    }

    // Extend the imported columns with the 'View' column
    const columns = [
        {

            Header: 'S.No',
            width: "7%",
            accessor: (originalRow, i) => <> {i + 1}</>,
            Cell: ({ cell: { value } }) => (
                <div style={{ textAlign: "center", }}>
                    <span style={{ alignItems: "center", }}>
                        {value}
                    </span>
                </div>),
        },
        {
            Header: 'Item',
            accessor: (originalRow, index) => originalRow,
            // accessor: 'item',
            Cell: ({ cell: { value } }) => (<div
                className=''>

                {value?.item}

            </div>),
        },

        {
            Header: 'View',
            accessor: originalRow => originalRow,
            Cell: ({ cell: { value } }) => (
                <div className='d-flex justify-content-center align-items-center'>
                    <Button
                        variant="success" size='sm'
                        // onClick={() => { getPSWiseDetailsByScheme(value) }}
                        onClick={() => {
                            performAction(value)

                        }}
                    >
                        <VIEW_ICON />   </Button>

                </div>),
        },

        {
            Header: 'Summary',
            accessor: 'action2',
            Cell: ({ cell: { value } }) => (<div
                className='d-flex justify-content-center align-items-center'>
                <Button
                    variant="warning" size='sm'
                    onClick={() => { getSummaryPdf(value) }}
                >
                    <PDF_ICON />
                </Button>
            </div>),
        },
        {
            Header: 'Details',
            accessor: 'action',
            Cell: ({ cell: { value } }) => (<div className='d-flex justify-content-center align-items-center'>
                <Button
                    variant="warning" size='sm'
                    onClick={() => { getPdf(value) }}
                >
                    <PDF_ICON />
                </Button>
            </div>),
        },
        {
            Header: 'Both',
            accessor: 'action3',
            Cell: ({ cell: { value } }) => (<div className='d-flex justify-content-center align-items-center'>
                <Button
                    variant="warning" size='sm'
                    onClick={() => { getCombinedPdf(value) }}
                >
                    <PDF_ICON />
                </Button>
            </div>),
        },
    ];

    return (
        <>
            <FormHeader formHeading="" className=""></FormHeader>
            <Container fluid className='outer-page-content-container-big-large-withoutstyle'>
                <Row className='mb-4'>
                    <Col xs={12} sm={12} md={12}
                        lg={12} xl={12} xxl={12} className="page-titlespacing mb-0 ">
                        <div
                            className="inner-herbpage-service-title-menu m-0">
                            <h1
                                className=''>Priority Subject Wise Report</h1>
                        </div>
                    </Col>
                </Row>
            </Container>
            <Container
                className="outer-page-content-container-big-large ">
                <StickyRowTopStrip />

                <REGTable
                    columns={columns ||
                        []}
                    data={data || []}
                />


                {
                    smallData[0] && <Modal size="xl" aria-labelledby="contained-modal-title-vcenter"


                        centered
                        show={smallModal}
                    >
                        <Modal.Header >
                            <Col xs={12} sm={12} md={9} lg={9}
                                xl={9} xxl={9}> <Modal.Title>{heading || "Details"}</Modal.Title>
                            </Col>
                            <Col xs={12} sm={12} md={3} lg={3} xl={3} xxl={3}>
                                <Button variant="danger" style={{ float: 'right' }}
                                    onClick={() => setSmallModal(false)}>Cancel</Button>
                            </Col></Modal.Header>

                        <Modal.Body>
                            <Container>
                                <table
                                    className="table table-bordered table-hover" size="xl">
                                    <thead>
                                        <th className='p-3'>S.No.</th>
                                        <th className='p-3'>Name</th>
                                        <th className='p-3'>Total

                                        </th>
                                        <th className='p-3'>Completed</th>
                                        <th className='p-3'>Processed & Found Financial</th>
                                        <th className='p-3'>Work In Progress

                                        </th>
                                        <th className='p-3'>Not Started</th>
                                    </thead>
                                    <tbody>
                                        {
                                            smallData.map((x, index) => <>
                                                <tr>
                                                    <td style={{ textAlign: "center" }} >{index + 1}</td>
                                                    <td style={{ textAlign: "left" }}>{x?.positionName}

                                                    </td>
                                                    <td style={
                                                        { textAlign: "center" }}>{
                                                            x?.completed +
                                                            x?.processedFoundFinancial +
                                                            x?.workInProgress +
                                                            x?.notStarted
                                                        }</td>
                                                    <td style={{ textAlign: "center" }}>{x?.completed}</td>
                                                    <td style={{ textAlign: "center" }}>{x?.processedFoundFinancial}</td>
                                                    <td style={{ textAlign: "center" }}>{x?.workInProgress}

                                                    </td>
                                                    <td style={{ textAlign: "center" }}>{x?.notStarted}</td>
                                                </tr>
                                            </>)
                                        }
                                        <tr>
                                            <td colSpan={2} style={{ textAlign: "center", fontWeight: "bold" }}>Total

                                            </td>
                                            <td style={{
                                                textAlign: "center",
                                                fontWeight: "bold"
                                            }}>{smallData.map(x => (
                                                x?.completed +
                                                x?.processedFoundFinancial +
                                                x?.workInProgress +
                                                x?.notStarted
                                            )).reduce((i, j) => parseFloat(i) + parseFloat(j))}</td>
                                            <td style={{ textAlign: "center", fontWeight: "bold" }}>
                                                {smallData.map(x => x?.completed).reduce((i, j) => parseFloat(i) + parseFloat(j))}</td>
                                            <td style={{ textAlign: "center", fontWeight: "bold" }}>{smallData.map(x => x?.processedFoundFinancial).reduce((i, j) => parseFloat(i) + parseFloat(j))}</td>
                                            <td style={{ textAlign: "center", fontWeight: "bold" }}>{smallData.map(x => x?.workInProgress).reduce((i, j) => parseFloat(i) + parseFloat(j))}</td>
                                            <td style={{ textAlign: "center", fontWeight: "bold" }}>
                                                {smallData.map(x => x?.notStarted).reduce((i, j) => parseFloat(i) + parseFloat(j))}
                                            </td>
                                        </tr>
                                    </tbody>
                                </table>  </Container>


                        </Modal.Body>  </Modal >


                }




                {
                    (code && heading) && <SummaryModal
                        show={showModal} setShow={setShowModal} code={code}
                        heading={heading} />
                }
            </Container >

        </>
    )

}
export default PSWiseReport;



const SummaryModal = ({ show, setShow, code, heading }) => {

    const componentRef = useRef();

    const handlePrint = useReactToPrint({
        content: () => componentRef?.current,
        documentTitle: heading,
        pageStyle: { size: 'A4' }
    });

    const [showModal, setShowModal] = useState(false);
    const [data, setData] = useState({});
    const [codes, setCodes] = useState({
        cmo: null,
        status: null,
        scheme: null,
        deptId: null
    })
    const getPSDataForReport = (targetCode) => {
        console.log("xyz", targetCode);
        if (targetCode != null)
            masterService.getPSDataForReport(targetCode).then(res => {
                setData(res.data)
            })
    }
    useEffect(() => {
        getPSDataForReport(code);
    }, [code])


    const getTotals = () => {
        return (<>
            <td style={{ backgroundColor: "rgb(185, 185, 189)", fontWeight: "bold", textAlign: "center" }}>
                <button
                    className='hover-color'
                    type="button"
                    style={{ border: "none", backgroundColor: "transparent" }}
                    onClick={() => {
                        getDetailsData({
                            scheme: code,
                            cmo: null,
                            status: [0, 1, 2, 9],
                            deptId: null
                        })
                    }}>
                    {
                        data?.names.map((x, index) => data.collect[x].map((y, index) => (y?.completed + y?.processedFoundFinancial + y?.workInProgress + y?.notStarted)).reduce((i, j) => parseFloat(i) + parseFloat(j))).reduce((i, j) => parseFloat(i) + parseFloat(j))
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
                            cmo: null,
                            status: [9],
                            deptId: null
                        })
                    }}>
                    {
                        data?.names.map((x, index) => data.collect[x].map((y, index) => y?.completed).reduce((i, j) => parseFloat(i) + parseFloat(j))).reduce((i, j) => parseFloat(i) + parseFloat(j))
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
                            cmo: null,
                            status: [2],
                            deptId: null
                        })
                    }}>
                    {
                        data?.names.map((x, index) => data.collect[x].map((y, index) => y?.processedFoundFinancial).reduce((i, j) => parseFloat(i) + parseFloat(j))).reduce((i, j) => parseFloat(i) + parseFloat(j))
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
                            cmo: null,
                            status: [1],
                            deptId: null
                        })
                    }}>
                    {
                        data?.names.map((x, index) => data.collect[x].map((y, index) => y?.workInProgress).reduce((i, j) => parseFloat(i) + parseFloat(j))).reduce((i, j) => parseFloat(i) + parseFloat(j))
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
                            cmo: null,
                            status: [0],
                            deptId: null
                        })
                    }}>
                    {
                        data?.names.map((x, index) => data.collect[x].map((y, index) => y?.notStarted).reduce((i, j) => parseFloat(i) + parseFloat(j))).reduce((i, j) => parseFloat(i) + parseFloat(j))
                    }
                </button>

            </td>
        </>)
    }

    const getDetailsData = ({ scheme, cmo, status,
        deptId }) => {
        setCodes(
            {
                scheme: scheme,
                cmo: cmo,
                status: status,

                deptId: deptId
            })
        setShowModal(true)
    }


    return (
        <>
            <Modal size="xl"

                aria-labelledby="contained-modal-title-vcenter"
                centered
                show={show}  >

                <Modal.Header >
                    <Col xs={12} sm={12}
                        md={9} lg={9} xl={9} xxl={9}> <Modal.Title>{heading || ""}
                        </Modal.Title> </Col>
                    <Col xs={12} sm={12} md={3} lg={3} xl={3} xxl={3}>
                        <Button variant="danger" style={{ float: 'right' }}
                            onClick={() => setShow(false)}>Close
                        </Button>
                    </Col>
                </Modal.Header>
                <Modal.Body>
                    <Row className='mb-2'>
                        <Col xs={12} sm={12} md={10}
                            lg={10} xl={10} xxl={10}>
                        </Col>
                        <Col xs={12} sm={12} md={2} lg={2} xl={2} xxl={2}>
                            {/* <div 
                            className='d-flex justify-content-end align-items-center'>
                                <Button className='me-3' variant='outline-danger' onClick={() => {
                                     handlePrint() }}> <PDF_ICON /> 
                                     </Button>
                            </div> */}
                        </Col>  </Row>

                    <Container>
                        <div className='daitable'
                            ref={componentRef}>
                            {
                                (data.names && data.collect) && <table
                                    className="table table-bordered table-hover" size="xl">
                                    <thead>
                                        <th className='p-3'>S.No.</th>
                                        <th className='p-3'>Name</th>
                                        <th className='p-3'>Total</th>

                                        <th className='p-3'>Completed</th>
                                        <th className='p-3'>Processed & Found Financial

                                        </th>
                                        <th className='p-3'>Work In Progress</th>
                                        <th className='p-3'>Not Started</th>
                                    </thead>
                                    <tbody>
                                        {
                                            data?.names.map((x, index) => <>
                                                <tr>
                                                    <td style={{ backgroundColor: "rgb(185, 185, 189)", fontWeight: "bold", textAlign: "center" }}>{numberToLetter(index + 1)}</td>
                                                    <td style={{ backgroundColor: "rgb(185, 185, 189)", fontWeight: "bold", textAlign: "left" }}>
                                                        <span>
                                                            {x}
                                                        </span>
                                                    </td>
                                                    <td style={{ backgroundColor: "rgb(185, 185, 189)", fontWeight: "bold", textAlign: "center" }}>
                                                        <button
                                                            className='hover-color'
                                                            type="button"
                                                            style={{ border: "none", backgroundColor: "transparent" }}
                                                            onClick={() => {
                                                                getDetailsData({
                                                                    scheme: code,
                                                                    cmo: data.collect[x][0].cmo,
                                                                    status: [0, 1, 2, 9],
                                                                    deptId: null
                                                                })
                                                            }}>
                                                            {data.collect[x].map(y => (y?.completed + y?.processedFoundFinancial + y?.workInProgress + y?.notStarted)).reduce((i, j) => parseFloat(i) + parseFloat(j))}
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
                                                                    cmo: data.collect[x][0].cmo,
                                                                    status: [9],
                                                                    deptId: null
                                                                })
                                                            }}>
                                                            {data.collect[x].map(y => y?.completed).reduce((i, j) => parseFloat(i) + parseFloat(j))}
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
                                                                    cmo: data.collect[x][0].cmo,
                                                                    status: [2],
                                                                    deptId: null
                                                                })
                                                            }}>
                                                            {data.collect[x].map(y => y?.processedFoundFinancial).reduce((i, j) => parseFloat(i) + parseFloat(j))}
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
                                                                    cmo: data.collect[x][0].cmo,
                                                                    status: [1],
                                                                    deptId: null
                                                                })
                                                            }}>
                                                            {data.collect[x].map(y => y?.workInProgress).reduce((i, j) => parseFloat(i) + parseFloat(j))}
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
                                                                    cmo: data.collect[x][0].cmo,
                                                                    status: [0],
                                                                    deptId: null
                                                                })
                                                            }}>
                                                            {data.collect[x].map(y => y?.notStarted).reduce((i, j) => parseFloat(i) + parseFloat(j))}
                                                        </button>
                                                    </td>
                                                </tr >
                                                {
                                                    data.collect[x].map((y, index) => <>
                                                        <tr>
                                                            <td style={{ textAlign: "center" }}>{index + 1}</td>
                                                            <td style={{ textAlign: "left" }}>
                                                                <span>
                                                                    {y?.deptName}
                                                                </span>
                                                            </td>
                                                            <td style={{ textAlign: "center", fontWeight: "bold" }}>
                                                                <button
                                                                    className='hover-color'
                                                                    type="button"
                                                                    style={{ border: "none", backgroundColor: "transparent" }}
                                                                    onClick={() => {
                                                                        getDetailsData({
                                                                            scheme: code,
                                                                            cmo: null,
                                                                            status: [0, 1, 2, 9],
                                                                            deptId: y?.deptId
                                                                        })
                                                                    }}>
                                                                    {y?.completed +
                                                                        y?.processedFoundFinancial +
                                                                        y?.workInProgress +
                                                                        y?.notStarted}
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
                                                                            cmo: null,
                                                                            status: [9],
                                                                            deptId: y?.deptId
                                                                        })
                                                                    }}>
                                                                    {y?.completed}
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
                                                                            cmo: null,
                                                                            status: [2],
                                                                            deptId: y?.deptId
                                                                        })
                                                                    }}>
                                                                    {y?.processedFoundFinancial}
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
                                                                            cmo: null,
                                                                            status: [1],
                                                                            deptId: y?.deptId
                                                                        })
                                                                    }}>
                                                                    {y?.workInProgress}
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
                                                                            cmo: null,
                                                                            status: [0],
                                                                            deptId: y?.deptId
                                                                        })
                                                                    }}>
                                                                    {y?.notStarted}
                                                                </button>

                                                            </td>
                                                        </tr>
                                                    </>)

                                                }
                                            </>)
                                        }
                                        <tr>
                                            <td style={{
                                                backgroundColor: "rgb(185, 185, 189)", fontWeight: "bold",
                                                textAlign: "center"
                                            }} colSpan={2}>
                                                <span>
                                                    Grand Total
                                                </span> </td>

                                            {
                                                getTotals()
                                            }
                                        </tr>
                                    </tbody> </table>

                            }
                            <DetailsModal
                                show={showModal} setShow={setShowModal} codes={codes}
                                heading={heading} />
                        </div>
                    </Container>
                </Modal.Body> </Modal >

        </>
    )
}


const DetailsModal = ({ show, setShow,
    codes, heading }) => {

    const [data, setData] = useState([]);

    const componentRef = useRef();

    const handlePrint = useReactToPrint(
        {
            content: () => componentRef?.current,
            documentTitle: heading,

            pageStyle: { size: 'A4' }
        }
    );


    const reqCode = {

    }

    const getPSDetailsDataForReportByScheme = (code, status) => {
        console.log("xyz", codes);
        if (code != null && status != null)
            masterService.getPSDetailsDataForReportByScheme(code, status).then(res => {
                setData(res.data)
            })
    }

    const getPSDetailsDataForReportByCmo = (code, cmo, status) => {
        console.log("xyz", codes);
        if (code != null && status != null)
            masterService.getPSDetailsDataForReportByCmo(code, cmo, status).then(res => {
                setData(res.data)
            })
    }
    const getPSDetailsDataForReportByDept = (code, deptId, status) => {
        console.log("xyz", codes);
        if (code != null && status != null)
            masterService.getPSDetailsDataForReportByDept(code, deptId, status).then(res => {
                setData(res.data)
            })
    }

    const getPSDetailsDataForReport = ({
        scheme, cmo, status, deptId }) => {
        if (deptId == null && cmo == null)

            getPSDetailsDataForReportByScheme(codes.scheme,
                codes.status);
        else if (deptId == null)
            getPSDetailsDataForReportByCmo(codes.scheme,
                codes.cmo, codes.status);
        else if (cmo == null)
            getPSDetailsDataForReportByDept(codes.scheme, codes.deptId,
                codes.status);
        else
            showNotification('error', "Unable to Fetch Data")
    }


    useEffect(() => {
        getPSDetailsDataForReport(codes);

        // getPSDetailsDataForReportByDept(codes.scheme, codes.deptId, codes.status);
        // getPSDetailsDataForReportByScheme('2A', [0, 1, 2, 9]);
    },
        [codes])

    return (
        <>
            <div
                className='secondPop'>
                <Modal
                    className='secondPopup'
                    size="xl"
                    aria-labelledby="contained-modal-title-vcenter"
                    centered
                    show={show}
                >
                    <Modal.Header >
                        <Col xs={12}
                            sm={12} md={9} lg={9} xl={9} xxl={9} > <Modal.Title>{heading}</Modal.Title>
                        </Col>
                        <Col xs={12} sm={12} md={3} lg={3} xl={3}
                            xxl={3}  >
                            <Button variant="danger" style={{ float: 'right' }}
                                onClick={() => setShow(false)}>Close
                            </Button>
                        </Col>
                    </Modal.Header>
                    <Modal.Body>
                        <Row
                            className='mb-2'>
                            <Col xs={12} sm={12} md={10} lg={10} xl={10}
                                xxl={10}>
                            </Col>
                            <Col xs={12} sm={12} md={2} lg={2} xl={2} xxl={2}>
                                <div
                                    className='d-flex justify-content-end align-items-center'>
                                    <Button className='me-3' variant='outline-danger' onClick={() => {
                                        handlePrint()

                                    }}> <PDF_ICON />
                                    </Button>
                                </div>
                            </Col> </Row>

                        <Container
                        >
                            <div ref={componentRef}>
                                {
                                    (data.names && data.collect) &&
                                    (
                                        data.names.length == 0 ? <>
                                            <Row>
                                                <Col xs={12} sm={12}
                                                    md={12} lg={12} xl={12} xxl={12}>
                                                    <h1 className='text-danger p-5'
                                                        style={{ textAlign: "center" }}>No Data Found</h1>
                                                </Col>
                                            </Row>
                                        </> : <>
                                            <div className='daitable'>
                                                <table
                                                    className="table table-bordered table-hover" size="xl">
                                                    <thead>
                                                        <th className='p-3'>S.No </th>
                                                        <th className='p-3'>Priority Subject </th>
                                                        <th className='p-3'>Gist of the proposal </th>
                                                        <th className='p-3'>e-File No
                                                        </th>
                                                        <th className='p-3'>Status of the Action Taken </th>
                                                        <th className='p-3'>Whether Action Completed</th>
                                                    </thead>

                                                    <tbody>
                                                        {
                                                            data?.names.map((x, index) => <>
                                                                <tr>
                                                                    <td colSpan={6} style={{ backgroundColor: "rgb(185, 185, 189)", fontWeight: "bold", textAlign: "left" }}>
                                                                        <span >
                                                                            {x}
                                                                        </span>
                                                                    </td>
                                                                </tr>
                                                                {
                                                                    data.collect[x].map((y, index) => <>
                                                                        <tr>
                                                                            <td> {y?.slNo} </td>
                                                                            <td> {y?.priorityItemDesc} </td>
                                                                            <td> {y?.gistProposal} </td>
                                                                            <td> {y?.efileNo} </td>
                                                                            <td> {y?.actionTaken} </td>
                                                                            <td> {y?.status} </td>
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
