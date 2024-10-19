import React, { useEffect, useRef, useState } from 'react';
import FormHeader from '../../Components/Header/FormHeader';
import StickyRowTopStrip from '../../Components/utils/StickyRowTopStrip';
import masterService from '../CommonServices/masterService';
import { Button, Col, Container, Modal, Row } from 'react-bootstrap';
import { PDF_ICON, showNotification } from '../CommonServices/commonFunctions';
import { useReactToPrint } from 'react-to-print';

const Scheme3Report = (props) => {

    const componentRef = useRef();

    const handlePrint = useReactToPrint({
        content: () => componentRef?.current,
        documentTitle: "Progress on review of Earlier Programmes (2019-24)",
        pageStyle: { size: 'A4' }
    });

    const [data, setData] = useState({});
    const [modalData, setModalData] = useState({});
    const [showModal, setShowModal] = useState(false);
    const [codes, setCodes] = useState({
        // cmo: 30153455,
        cmo: null,
        status: [0],
        // deptId: 2
        deptId: null
    })



    const getScheme3ReportByScheme = (status) => {
        console.log("xyz", codes);
        if (status != null)
            masterService.getScheme3ReportByScheme(status).then(res => {
                setModalData(res.data)
            })
    }
    const getScheme3ReportByCmo = (cmo, status) => {
        console.log("xyz", codes);
        if (status != null)
            masterService.getScheme3ReportByCmo(cmo, status).then(res => {
                setModalData(res.data)
            })
    }
    const getScheme3ReportByDept = (deptId, status) => {
        console.log("xyz", codes);
        if (status != null)
            masterService.getScheme3ReportByDept(deptId, status).then(res => {
                setModalData(res.data)
            })
    }

    const getScheme3ReportBySchemeAndSchemNameStatus = (status) => {
        console.log("xyz", codes);
        if (status != null)
            masterService.getScheme3ReportBySchemeAndSchemNameStatus(status).then(res => {
                setModalData(res.data)
            })
    }
    const getScheme3ReportByCmoAndSchemNameStatus = (cmo, status) => {
        console.log("xyz", codes);
        if (status != null)
            masterService.getScheme3ReportByCmoAndSchemNameStatus(cmo, status).then(res => {
                setModalData(res.data)
            })
    }
    const getScheme3ReportByDeptAndSchemNameStatus = (deptId, status) => {
        console.log("xyz", codes);
        if (status != null)
            masterService.getScheme3ReportByDeptAndSchemNameStatus(deptId, status).then(res => {
                setModalData(res.data)
            })
    }

    const x = 'Y'
    const y = 1

    const getScheme3Report = ({ cmo, status, deptId }) => {

        if (typeof status[0] == "string") {
            if (deptId == null && cmo == null)
                getScheme3ReportBySchemeAndSchemNameStatus(status);
            else if (deptId == null)
                getScheme3ReportByCmoAndSchemNameStatus(cmo, status);
            else if (cmo == null)
                getScheme3ReportByDeptAndSchemNameStatus(deptId, status);
            else
                showNotification('error', "Unable to Fetch Data")
        } else {
            if (deptId == null && cmo == null)
                getScheme3ReportByScheme(status);
            else if (deptId == null)
                getScheme3ReportByCmo(cmo, status);
            else if (cmo == null)
                getScheme3ReportByDept(deptId, status);
            else
                showNotification('error', "Unable to Fetch Data")
        }
    }

    const getDetailsData = ({ cmo, status, deptId }) => {
        // setCodes({
        //     cmo: cmo,
        //     status: status,
        //     deptId: deptId
        // })
        getScheme3Report({
            cmo: cmo,
            status: status,
            deptId: deptId
        });
        setShowModal(true)
    }



    useEffect(() => {
        masterService.get3SchemeSummary().then((res) => {
            setData(res.data)
        })
    }, [])

    const numberToLetter = (num) => {
        const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
        const target = num % 26;
        return alphabet[target - 1]; // Adjust for zero-based index
    }

    const getTotals = (elements, cmoId) => {
        return (<>
            <td style={{ backgroundColor: "rgb(185, 185, 189)", fontWeight: "bold", textAlign: "center" }}><span className='hover-color text-center' onClick={() => {
                getDetailsData({
                    cmo: cmoId,
                    status: [0, 1, 2, 9],
                    deptId: null
                })
            }}>{elements.map((y, index) => (
                y?.completed +
                y?.workInProgress +
                y?.notStarted +
                y?.schemeContinuedWithSameName +
                y?.continuedWithChangeOfName +
                y?.schemeDiscontinued))
                .reduce((i, j) => parseFloat(i) + parseFloat(j))}</span></td>
            <td style={{ backgroundColor: "rgb(185, 185, 189)", fontWeight: "bold", textAlign: "center" }}><span className='hover-color text-center' onClick={() => {
                getDetailsData({
                    cmo: cmoId,
                    status: [9],
                    deptId: null
                })
            }}>{elements.map((y, index) => (y?.completed)).reduce((i, j) => parseFloat(i) + parseFloat(j))}</span></td>
            <td style={{ backgroundColor: "rgb(185, 185, 189)", fontWeight: "bold", textAlign: "center" }}><span className='hover-color text-center' onClick={() => {
                getDetailsData({
                    cmo: cmoId,
                    status: [1],
                    deptId: null
                })
            }}>{elements.map((y, index) => (y?.workInProgress)).reduce((i, j) => parseFloat(i) + parseFloat(j))}</span></td>
            <td style={{ backgroundColor: "rgb(185, 185, 189)", fontWeight: "bold", textAlign: "center" }}><span className='hover-color text-center' onClick={() => {
                getDetailsData({
                    cmo: cmoId,
                    status: [0],
                    deptId: null
                })
            }}>{elements.map((y, index) => (y?.notStarted)).reduce((i, j) => parseFloat(i) + parseFloat(j))}</span></td>
            <td style={{ backgroundColor: "rgb(185, 185, 189)", fontWeight: "bold", textAlign: "center" }}><span className='hover-color text-center' onClick={() => {
                getDetailsData({
                    cmo: cmoId,
                    status: ['Y'],
                    deptId: null
                })
            }}>{elements.map((y, index) => (y?.schemeContinuedWithSameName)).reduce((i, j) => parseFloat(i) + parseFloat(j))}</span></td>
            <td style={{ backgroundColor: "rgb(185, 185, 189)", fontWeight: "bold", textAlign: "center" }}><span className='hover-color text-center' onClick={() => {
                getDetailsData({
                    cmo: cmoId,
                    status: ['N'],
                    deptId: null
                })
            }}>{elements.map((y, index) => (y?.continuedWithChangeOfName)).reduce((i, j) => parseFloat(i) + parseFloat(j))}</span></td>
            <td style={{ backgroundColor: "rgb(185, 185, 189)", fontWeight: "bold", textAlign: "center" }}><span className='hover-color text-center' onClick={() => {
                getDetailsData({
                    cmo: cmoId,
                    status: ['X'],
                    deptId: null
                })
            }}>{elements.map((y, index) => (y?.schemeDiscontinued)).reduce((i, j) => parseFloat(i) + parseFloat(j))}</span></td>
        </>)
    }

    const getGrandTotals = () => {
        const elements = data?.names.map(x => data.collect[x]).reduce((i, j) => i.concat(j), [])
        return (<>
            <td style={{ backgroundColor: "rgb(185, 185, 189)", fontWeight: "bold", textAlign: "center" }}><span className='hover-color text-center' onClick={() => {
                getDetailsData({
                    cmo: null,
                    status: [0, 1, 2, 9],
                    deptId: null
                })
            }}>{elements.map((y, index) => (
                y?.completed +
                y?.workInProgress +
                y?.notStarted +
                y?.schemeContinuedWithSameName +
                y?.continuedWithChangeOfName +
                y?.schemeDiscontinued))
                .reduce((i, j) => parseFloat(i) + parseFloat(j))}</span></td>
            <td style={{ backgroundColor: "rgb(185, 185, 189)", fontWeight: "bold", textAlign: "center" }}><span className='hover-color text-center' onClick={() => {
                getDetailsData({
                    cmo: null,
                    status: [9],
                    deptId: null
                })
            }}>{elements.map((y, index) => (y?.completed)).reduce((i, j) => parseFloat(i) + parseFloat(j))}</span></td>
            <td style={{ backgroundColor: "rgb(185, 185, 189)", fontWeight: "bold", textAlign: "center" }}><span className='hover-color text-center' onClick={() => {
                getDetailsData({
                    cmo: null,
                    status: [1],
                    deptId: null
                })
            }}>{elements.map((y, index) => (y?.workInProgress)).reduce((i, j) => parseFloat(i) + parseFloat(j))}</span></td>
            <td style={{ backgroundColor: "rgb(185, 185, 189)", fontWeight: "bold", textAlign: "center" }}><span className='hover-color text-center' onClick={() => {
                getDetailsData({
                    cmo: null,
                    status: [0],
                    deptId: null
                })
            }}>{elements.map((y, index) => (y?.notStarted)).reduce((i, j) => parseFloat(i) + parseFloat(j))}</span></td>
            <td style={{ backgroundColor: "rgb(185, 185, 189)", fontWeight: "bold", textAlign: "center" }}><span className='hover-color text-center' onClick={() => {
                getDetailsData({
                    cmo: null,
                    status: ['Y'],
                    deptId: null
                })
            }}>{elements.map((y, index) => (y?.schemeContinuedWithSameName)).reduce((i, j) => parseFloat(i) + parseFloat(j))}</span></td>
            <td style={{ backgroundColor: "rgb(185, 185, 189)", fontWeight: "bold", textAlign: "center" }}><span className='hover-color text-center' onClick={() => {
                getDetailsData({
                    cmo: null,
                    status: ['N'],
                    deptId: null
                })
            }}>{elements.map((y, index) => (y?.continuedWithChangeOfName)).reduce((i, j) => parseFloat(i) + parseFloat(j))}</span></td>
            <td style={{ backgroundColor: "rgb(185, 185, 189)", fontWeight: "bold", textAlign: "center" }}><span className='hover-color text-center' onClick={() => {
                getDetailsData({
                    cmo: null,
                    status: ['X'],
                    deptId: null
                })
            }}>{elements.map((y, index) => (y?.schemeDiscontinued)).reduce((i, j) => parseFloat(i) + parseFloat(j))}</span></td>
        </>)
    }


    return (<>
        <FormHeader formHeading=""></FormHeader>
        <Container className='outer-page-content-container-big-large-withoutstyle'>
            <Row className='mb-4'>
                <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12} className="page-titlespacing mb-0 ">
                    <div className="inner-herbpage-service-title-menu m-0">
                        <h1 className=''>Progress on review of Earlier Programmes (2019-24)</h1>
                    </div>
                </Col>
            </Row>
        </Container>
        <Container className="outer-page-content-container-big-large">
            <StickyRowTopStrip />
            <Row className='mb-2'>
                <Col xs={12} sm={12} md={10} lg={10} xl={10} xxl={10}>
                </Col>
                <Col xs={12} sm={12} md={2} lg={2} xl={2} xxl={2}>
                    <div className='d-flex justify-content-end align-items-center'>
                        <Button className='me-3' variant='outline-danger' onClick={() => { handlePrint() }}> <PDF_ICON /> </Button>
                    </div>
                </Col>
            </Row>

            <div ref={componentRef}>
                {
                    (data.names && data.collect) && <table className="table table-bordered table-hover" size="xl">
                        <thead>
                            <th className='p-3'>S.No.</th>
                            <th className='p-3'>Name</th>
                            <th className='p-3'>Total</th>
                            <th className='p-3'>Completed</th>
                            <th className='p-3'>Work In Progress</th>
                            <th className='p-3'>Not Started</th>
                            <th className='p-3'>Scheme Continued With Same Name</th>
                            <th className='p-3'>Continued With Change Of Name</th>
                            <th className='p-3'>Scheme Discontinued</th>
                        </thead>
                        <tbody>
                            {
                                data?.names.map((x, index) => <>
                                    <tr>
                                        <td style={{ backgroundColor: "rgb(185, 185, 189)", fontWeight: "bold", textAlign: "center" }}>{numberToLetter(index + 1)}</td>
                                        <td style={{ backgroundColor: "rgb(185, 185, 189)", fontWeight: "bold", textAlign: "left" }}><span
                                            // className='hover-color text-center' 
                                            onClick={() => {
                                                // getDetailsData({
                                                //     cmo: null,
                                                //     status: [0],
                                                //     deptId: null
                                                // })
                                            }}>{x}</span></td>
                                        {
                                            getTotals(data.collect[x], data.collect[x][0].cmo)
                                        }

                                    </tr>
                                    {
                                        data.collect[x].map((y, index) => <>
                                            <tr>
                                                <td style={{ textAlign: "center" }}>{index + 1}</td>
                                                <td><span
                                                    // className='hover-color text-center' 
                                                    onClick={() => {
                                                        // getDetailsData({
                                                        //     cmo: null,
                                                        //     status: [0],
                                                        //     deptId: null
                                                        // })
                                                    }}>{y?.deptName}</span></td>
                                                <td style={{ textAlign: "center" }}><span className='hover-color text-center'

                                                    onClick={() => {
                                                        getDetailsData({
                                                            cmo: null,
                                                            status: [0, 1, 2, 9],
                                                            deptId: y?.deptId
                                                        })
                                                    }}>{y?.completed +
                                                        y?.workInProgress +
                                                        y?.notStarted +
                                                        y?.schemeContinuedWithSameName +
                                                        y?.continuedWithChangeOfName +
                                                        y?.schemeDiscontinued}</span></td>
                                                <td style={{ textAlign: "center" }}><span className='hover-color text-center'

                                                    onClick={() => {
                                                        getDetailsData({
                                                            cmo: null,
                                                            status: [9],
                                                            deptId: y?.deptId
                                                        })
                                                    }}>{y?.completed}</span></td>
                                                <td style={{ textAlign: "center" }}><span className='hover-color text-center'

                                                    onClick={() => {
                                                        getDetailsData({
                                                            cmo: null,
                                                            status: [1],
                                                            deptId: y?.deptId
                                                        })
                                                    }}>{y?.workInProgress}</span></td>
                                                <td style={{ textAlign: "center" }}><span className='hover-color text-center'

                                                    onClick={() => {
                                                        getDetailsData({
                                                            cmo: null,
                                                            status: [0],
                                                            deptId: y?.deptId
                                                        })
                                                    }}>{y?.notStarted}</span></td>
                                                <td style={{ textAlign: "center" }}><span className='hover-color text-center'

                                                    onClick={() => {
                                                        getDetailsData({
                                                            cmo: null,
                                                            status: [0],
                                                            deptId: y?.deptId
                                                        })
                                                    }}>{y?.schemeContinuedWithSameName}</span></td>
                                                <td style={{ textAlign: "center" }}><span className='hover-color text-center'

                                                    onClick={() => {
                                                        getDetailsData({
                                                            cmo: null,
                                                            status: [0],
                                                            deptId: y?.deptId
                                                        })
                                                    }}>{y?.continuedWithChangeOfName}</span></td>
                                                <td style={{ textAlign: "center" }}><span className='hover-color text-center'

                                                    onClick={() => {
                                                        getDetailsData({
                                                            cmo: null,
                                                            status: [0],
                                                            deptId: y?.deptId
                                                        })
                                                    }}>{y?.schemeDiscontinued}</span></td>
                                            </tr>
                                        </>)
                                    }
                                </>)
                            }
                            <tr>
                                <td style={{ backgroundColor: "rgb(185, 185, 189)", fontWeight: "bold", textAlign: "center" }} colSpan={2}>
                                    <span
                                    // className='hover-color'
                                    // onClick={() => {
                                    //     getDetailsData({
                                    //         scheme: code,
                                    //         cmo: null,
                                    //         status: [0, 1, 2, 9],
                                    //         deptId: null
                                    //     })

                                    // }}
                                    >
                                        Grand Total
                                    </span>
                                </td>
                                {
                                    getGrandTotals(data.collect)
                                }
                            </tr>

                        </tbody>
                    </table>
                }
                {
                    true && <SchemeModal
                        show={showModal}
                        setShow={setShowModal}
                        data={modalData}
                        heading={"Progress on review of Earlier Programmes (2019-24)"}
                    />
                }
            </div>

        </Container>
    </>)

}
export default Scheme3Report;

const SchemeModal = ({ show, setShow, data, heading }) => {

    const componentRef = useRef();

    const handlePrint = useReactToPrint({
        content: () => componentRef?.current,
        documentTitle: heading,
        pageStyle: { size: 'A4' }
    });


    return (
        <Modal
            size="xl"
            aria-labelledby="contained-modal-title-vcenter"
            centered
            show={show}
        >
            <Modal.Header >
                <Col xs={12} sm={12} md={9} lg={9} xl={9} xxl={9} > <Modal.Title>{heading}</Modal.Title> </Col>
                <Col xs={12} sm={12} md={3} lg={3} xl={3} xxl={3}  >
                    <Button variant="warning" style={{ float: 'right' }} onClick={() => setShow(false)}>Cancel</Button>
                </Col>
            </Modal.Header>
            <Modal.Body>
                <Row className='mb-2'>
                    <Col xs={12} sm={12} md={10} lg={10} xl={10} xxl={10}>
                    </Col>
                    <Col xs={12} sm={12} md={2} lg={2} xl={2} xxl={2}>
                        <div className='d-flex justify-content-end align-items-center'>
                            <Button className='me-3' variant='outline-danger' onClick={() => { handlePrint() }}> <PDF_ICON /> </Button>
                        </div>
                    </Col>
                </Row>
                <Container>
                    <div ref={componentRef}>
                        {
                            (data.names && data.collect) && (
                                data.names.length == 0 ? <>
                                    <Row>
                                        <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                                            <h1 className='text-danger p-5' style={{ textAlign: "center" }}>No Data Found</h1>
                                        </Col>
                                    </Row>
                                </> : <>
                                    <table className="table table-bordered table-hover" size="xl">
                                        <thead>
                                            <th className='p-3'>S.No.</th>
                                            <th className='p-3'>Program Name</th>
                                            <th className='p-3'>Start Date</th>
                                            <th className='p-3'>Operational cost per year</th>
                                            <th className='p-3'>Brief Details of Programme​</th>
                                            <th className='p-3'>E-File No.​</th>
                                            <th className='p-3'>Review Completed</th>
                                            <th className='p-3'>Where review Completed​</th>
                                        </thead>
                                        <tbody>
                                            {
                                                data?.names.map((x, index) => <>
                                                    <tr>
                                                        <td style={{ backgroundColor: "rgb(185, 185, 189)", fontWeight: "bold", textAlign: "left" }}
                                                            colSpan={8}> {x} </td>
                                                    </tr >
                                                    {
                                                        data.collect[x].map((y, index) => <>
                                                            <tr>
                                                                <td>{index + 1}</td>
                                                                <td>{y?.programName}</td>
                                                                <td>{y?.startDate}</td>
                                                                <td>{y?.operationalCost}</td>
                                                                <td>{y?.brieDetailsOfProgramme}</td>
                                                                <td>{y?.efileNo}</td>
                                                                <td>{y?.statusDesc}</td>
                                                                <td>{y?.reviewCompletedStatus}</td>
                                                            </tr>
                                                        </>)
                                                    }
                                                </>)
                                            }
                                        </tbody>
                                    </table>
                                </>)
                        }
                    </div>
                </Container>
            </Modal.Body>
        </Modal>


    )
}