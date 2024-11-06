import { Field, Formik } from 'formik';
import React, { useEffect, useRef, useState } from 'react';
import { Button, Col, Container, Form, Modal, Row, Table } from "react-bootstrap";
import { PDF_ICON, showNotification, VIEW_ICON } from '../CommonServices/commonFunctions';
import RTableCustom from '../Tables/RTableCustom';
import * as Yup from 'yup';
import FormHeader from '../../Components/Header/FormHeader';
import { useReactToPrint } from 'react-to-print'
import { MdClose } from 'react-icons/md';
import masterService from '../CommonServices/masterService';
import StickyRowTopStrip from '../../Components/utils/StickyRowTopStrip';
import REGTable from '../Tables/RegularTable';

import { schemesColumns } from './COlumns';
import { numberToLetter } from './ItemReportsHelper';

const Item7Report = () => {

    const [showModal, setShowModal] = useState(false);
    const [code, setCode] = useState(null);
    const [heading, setHeading] = useState(null);

    const [smallData, setSmallData] = useState([]);
    const [smallModal, setSmallModal] = useState(false);

    const [data, setData] = useState([]);

    useEffect(() => {
        masterService.getItem7Names().then(res => {
            setData(res.data.map(x => (
                {
                item: x?.itemName + ' - ' + x?.itemDescription,
                action: `getItem${x?.itemName}Pdf`,

                action2: x?.itemName,
                action3: x?.itemName,
            }))); });
       
    }, 
    []);

    const performAction = (item) => {
        setCode(item?.action3);
        setHeading(item?.item);

        setShowModal(true);  }
  

    const getPSWiseDetailsByScheme = (item) => {
        setHeading(item?.item);
        masterService.getPSWiseDetailsByScheme(item?.action3).then(res =>
             {
            setSmallData(res?.data)
            setSmallModal(true)
        }) }
   

    const getSummaryPdf = (key) => {
        masterService.viewItemSevenSummaryPdf(key).then(res => {
            if (res.data) 
                {
                const url = window.URL.createObjectURL(new Blob([res.data], 
                    { type: "application/pdf" }));
                let tab = window.open();
                tab.location.href = url;
            } });
       
    };
    const getDetailsPdf = (key) => {
        masterService.viewItemSevenDetailsPdf(key).then(res => {
            if (res.data) {
                const url = window.URL.createObjectURL(new Blob([res.data], 
                    { type: "application/pdf" }));
                let tab = window.open();
                tab.location.href = url;
            }
        });};
    

    
 
    const columns = [
        {
            Header: 'Sl.No',
            accessor: (originalRow, i) => <>{i + 1}</>,
            Cell: ({ cell: { value } }) => (
            <div>
                <span style={{ testAlign: "center" }
            }>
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
            Cell: ({ cell: { value } }) => (<div 
            className='d-flex justify-content-center align-items-center'>
                <Button
                    variant="success" size='sm'
                    // onClick={() => { getPSWiseDetailsByScheme(value) }}
                    onClick={() => { performAction(value) 

                    }}
                >
                    <VIEW_ICON />   </Button>
             
            </div>),
        },
        {
            id: "Summary",
            Header: 'Summary',
            accessor: 'action2',
            Cell: ({ cell: { value } }) => (<div 
            className='d-flex justify-content-center align-items-center'>
                <Button
                    variant="warning" size='sm'
                    onClick={() => { getSummaryPdf(value) }
                }
                >
                    <PDF_ICON />  </Button>
              
            </div>),
        },
        {
            id: "Details",
            Header: 'Details',
            accessor: 'action2',
            Cell: ({ cell: { value } }) => (<div 
            className='d-flex justify-content-center align-items-center'>
                <Button
                    variant="warning" size='sm'
                    onClick={() => { 
                        getDetailsPdf(value) }}
                >
                    <PDF_ICON />
                </Button>
            </div>
            ),
        },
        // {
        //     Header: 'Both',
        //     accessor: 'action3',
        //     Cell: ({ cell: { value } }) => (<div className='d-flex justify-content-center align-items-center'>
        //         <Button
        //             variant="warning" size='sm'
        //             onClick={() => { getCombinedPdf(value) }}
        //         >
        //             <PDF_ICON />
        //         </Button>
        //     </div>),
        // },
    ];

    return (
        <>
            <FormHeader formHeading="" 
            className=""></FormHeader>
            <Container fluid className='outer-page-content-container-big-large-withoutstyle'>
                <Row className='mb-4'>
                    <Col xs={12} sm={12} md={12} lg={12} 
                    xl={12} xxl={12} 
                    className="page-titlespacing mb-0 ">
                        <div className="inner-herbpage-service-title-menu m-0">
                            <h1 className=''>AP Reorganisation Act - Educational Institutions and Infrastructure Projects

                            </h1>
                        </div>
                    </Col>
                </Row>  </Container>
          
            <Container 
            className="outer-page-content-container-big-large ">
                <StickyRowTopStrip />

                <REGTable
                    columns={columns || 
                        []}
                    data={data || []

                    }
                />
                {/* <Row>
                    <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                        <Button variant='btn btn-primary' onClick={() => { setShowModal(true) }}>Show Modal</Button>
                    </Col>
                </Row> */}

                {
                    smallData[0] && <Modal
                        size="xl"
                        aria-labelledby="contained-modal-title-vcenter"
                        centered
                        show={smallModal}
                    >
                        <Modal.Header >
                            <Col xs={12} sm={12} md={9} lg={9} xl={9} xxl={9}> 
                            <Modal.Title>{heading || "Details"}</Modal.Title> </Col>
                            <Col xs={12} sm={12} md={3} lg={3} xl={3} xxl={3}>
                                <Button variant="warning" style={{ float: 'right' }} 
                                onClick={() => setSmallModal(false)}>Cancel
                                </Button>
                            </Col>
                        </Modal.Header>
                        <Modal.Body>
                            <Container>
                                <table className="table table-bordered table-hover" 
                                size="xl">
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
                                            smallData.map((x, index) => <>
                                                <tr>
                                                    <td style={{ textAlign: "center" }} >{index + 1}</td>
                                                    <td style={{ textAlign: "left" }}>{x?.positionName}

                                                    </td>
                                                    <td style={{ textAlign: "center" }}>{
                                                        x?.completed +
                                                        x?.processedFoundFinancial +
                                                        x?.workInProgress +

                                                        x?.notStarted
                                                    }</td>
                                                    <td style={{ textAlign: "center" }}>
                                                        {x?.completed}</td>
                                                    <td style={{ textAlign: "center" }}>{x?.processedFoundFinancial}</td>
                                                    <td style={{ textAlign: "center" }}>{x?.workInProgress}</td>
                                                    <td style={{ textAlign: "center" }}>{x?.notStarted}</td>
                                                </tr>
                                            </>
                                            )
                                        }
                                        <tr>
                                            <td colSpan={2} style={{ textAlign: "center",
                                                 fontWeight: "bold" }}>Total</td>
                                            <td style={{ textAlign: "center", fontWeight: "bold" }}>{smallData.map(x => (
                                                x?.completed +
                                                x?.processedFoundFinancial +
                                                x?.workInProgress +
                                                x?.notStarted
                                            )).reduce((i, j) => parseFloat(i) + parseFloat(j))}</td>
                                            <td style={{ textAlign: "center", fontWeight: "bold" }}>
                                                {smallData.map(x => x?.completed).reduce((i, j) => parseFloat(i) + parseFloat(j))}</td>
                                            <td style={{ textAlign: "center", fontWeight: "bold" }}>{smallData.map(x => x?.processedFoundFinancial).reduce((i, j) => parseFloat(i) + parseFloat(j))}</td>
                                            <td style={{ textAlign: "center", fontWeight: "bold" }}>{smallData.map(x => x?.workInProgress).reduce((i, j) => parseFloat(i) + parseFloat(j))}</td>
                                            <td style={{ textAlign: "center", fontWeight: "bold" }}>{smallData.map(x => x?.notStarted).reduce((i, j) => parseFloat(i) + parseFloat(j))
                                                }</td>
                                        </tr>
                                    </tbody>
                                </table>   </Container>

                         
                        </Modal.Body>
                    </Modal >

                }




                {
                    (code && heading) && <SummaryModal 
                    show={showModal} setShow={setShowModal} code={code}
                     heading={heading} />
                }
            </Container >  </>)

      
    

}
export default Item7Report;



const SummaryModal = ({ show, setShow,
     code, heading }) => {

    const componentRef = useRef();

    const handlePrint = useReactToPrint(
        {
        content: () => componentRef?.current,
        documentTitle: heading,
        pageStyle: { size: 'A4' }  });
  

    const [showModal, setShowModal] = useState(
        false);
    const [data, setData] = useState({}

    );
    const [codes, setCodes] = useState({
        status: null,
        scheme: null,
        deptId: null })
   
    const getItem7Summary = (targetCode) => {
        if (targetCode != null)
            masterService.getItem7Summary(targetCode).then(res => {
               
                setData(res.data)
            })
    }
    useEffect(() => {
        getItem7Summary(code);
    }, [code])

    const getDetailsData = ({ scheme, status, deptId }) => {
        setCodes({
            scheme: scheme,
            status: status,
            deptId: deptId
        })
        setShowModal(true)
    }

    return (
        <>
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
                        <Button variant="secondary" style={{ float: 'right' }} 
                        onClick={() => {  setShow(false) }}><MdClose />
                        </Button>
                    </Col>
                </Modal.Header>
                <Modal.Body>
                    <Row className='mb-2'>
                        <Col xs={12} sm={12} md={10} lg={10} xl={10}
                         xxl={10}>
                        </Col>
                        <Col 
                        xs={12} sm={12} md={2} lg={2} xl={2} xxl={2}>
                            <div className='d-flex justify-content-end align-items-center'>
                                <Button className='me-3' variant='outline-danger' onClick={() => { 
                                    handlePrint() }}> <PDF_ICON /> 
                                    </Button>
                            </div>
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
                                                            <td style={{ textAlign: "center" }}>{index + 1}</td>
                                                            <td>{`${x.institute}`}</td>
                                                            <td style={{ textAlign: "center" }}>
                                                                <span
                                                                    className='hover-color'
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
                                                                </span>
                                                            </td>
                                                            <td style={{ textAlign: "center" }}>
                                                                <span
                                                                    className='hover-color'
                                                                    onClick={() => {
                                                                        getDetailsData({
                                                                            scheme: code,
                                                                            status: [1, 4],
                                                                            deptId: x.scheme
                                                                        })
                                                                    }}>
                                                                    {x.resolved}
                                                                </span>
                                                            </td>
                                                            <td style={{ textAlign: "center" }}>
                                                                <span
                                                                    className='hover-color'
                                                                    onClick={() => {
                                                                        getDetailsData({
                                                                            scheme: code,
                                                                            status: [2, 5],
                                                                            deptId: x.scheme
                                                                        })
                                                                    }}>
                                                                    {x.workInProgress}
                                                                </span>
                                                            </td>
                                                            <td style={{ textAlign: "center" }}>
                                                                <span
                                                                    className='hover-color'
                                                                    onClick={() => {
                                                                        getDetailsData({
                                                                            scheme: code,
                                                                            status: [3, 6],
                                                                            deptId: x.scheme
                                                                        })
                                                                    }}>
                                                                    {x.notResolved}
                                                                </span>
                                                            </td>
                                                        </tr>
                                                    </>)
                                                }
                                            </> : <>
                                                {
                                                    data.map((x, index) => <>
                                                        <tr>
                                                            <td style={{ textAlign: "center" }}>{index + 1}</td>
                                                            <td>{`${x.project}`}</td>
                                                            <td style={{ textAlign: "center" }}>
                                                                <span
                                                                    className='hover-color'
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
                                                                </span>
                                                            </td>
                                                            <td style={{ textAlign: "center" }}>
                                                                <span
                                                                    className='hover-color'
                                                                    onClick={() => {
                                                                        getDetailsData({
                                                                            scheme: code,
                                                                            status: [1, 4],
                                                                            deptId: x.scheme
                                                                        })
                                                                    }}>
                                                                    {x.started}
                                                                </span>
                                                            </td>
                                                            <td style={{ textAlign: "center" }}>
                                                                <span
                                                                    className='hover-color'
                                                                    onClick={() => {
                                                                        getDetailsData({
                                                                            scheme: code,
                                                                            status: [2, 5],
                                                                            deptId: x.scheme
                                                                        })
                                                                    }}>
                                                                    {x.pipeline}
                                                                </span>
                                                            </td>
                                                            <td style={{ textAlign: "center" }}>
                                                                <span
                                                                    className='hover-color'
                                                                    onClick={() => {
                                                                        getDetailsData({
                                                                            scheme: code,
                                                                            status: [3, 6],
                                                                            deptId: x.scheme
                                                                        })
                                                                    }}>
                                                                    {x.notStarted}
                                                                </span>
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
                                                            <span
                                                                className='hover-color'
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
                                                            </span>
                                                        </td>
                                                        <td style={{ backgroundColor: "rgb(185, 185, 189)", fontWeight: "bold", textAlign: "center" }}>
                                                            <span
                                                                className='hover-color'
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
                                                            </span>
                                                        </td>
                                                        <td style={{ backgroundColor: "rgb(185, 185, 189)", fontWeight: "bold", textAlign: "center" }}>
                                                            <span
                                                                className='hover-color'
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
                                                            </span>
                                                        </td>
                                                        <td style={{ backgroundColor: "rgb(185, 185, 189)", fontWeight: "bold", textAlign: "center" }}>
                                                            <span
                                                                className='hover-color'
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
                                                            </span>
                                                        </td>
                                                    </>
                                                </> : <>
                                                    <>
                                                        <td style={{ backgroundColor: "rgb(185, 185, 189)", fontWeight: "bold", textAlign: "center" }}>
                                                            <span
                                                                className='hover-color'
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
                                                            </span>
                                                        </td>
                                                        <td style={{ backgroundColor: "rgb(185, 185, 189)", fontWeight: "bold", textAlign: "center" }}>
                                                            <span
                                                                className='hover-color'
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
                                                            </span>
                                                        </td>
                                                        <td style={{ backgroundColor: "rgb(185, 185, 189)", fontWeight: "bold", textAlign: "center" }}>
                                                            <span
                                                                className='hover-color'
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
                                                            </span>
                                                        </td>
                                                        <td style={{ backgroundColor: "rgb(185, 185, 189)", fontWeight: "bold", textAlign: "center" }}>
                                                            <span
                                                                className='hover-color'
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
                                                            </span>
                                                        </td>
                                                    </>
                                                </>
                                            }
                                        </tr>
                                    </tbody>
                                </table>
                            }
                            {
                                true && <DetailsModal show={showModal} setShow={setShowModal} codes={codes} heading={heading} />
                            }
                        </div>
                    </Container>
                </Modal.Body>
            </Modal >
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
                <Modal className='secondPopup'   size="xl"
                  
                    aria-labelledby="contained-modal-title-vcenter"
                    centered
                    show={show}
                >
                    <Modal.Header >
                        <Col xs={12} sm={12} md={9} lg={9} xl={9} 
                        xxl={9} > <Modal.Title>{heading}</Modal.Title> </Col>
                        <Col xs={12} sm={12} md={3} lg={3} xl={3} xxl={3}  >
                            <Button variant="secondary" style={{ float: 'right' }} onClick={() => 
                                { setShow(false) }}>
                                    <MdClose /></Button>
                        </Col>
                    </Modal.Header>
                    <Modal.Body>
                        <Row className='mb-2'>
                            <Col xs={12} sm={12} md={10} 
                            lg={10} xl={10} xxl={10}>
                            </Col>
                            <Col xs={12} sm={12} md={2} lg={2} xl={2} xxl={2}>
                                <div className='d-flex justify-content-end align-items-center'>
                                    <Button className='me-3' variant='outline-danger' onClick={() => { handlePrint()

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
