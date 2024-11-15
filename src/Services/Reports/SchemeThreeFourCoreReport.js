import React, { useEffect, useRef, useState } from 'react';
import FormHeader from '../../Components/Header/FormHeader';
import StickyRowTopStrip from '../../Components/utils/StickyRowTopStrip';
import { Button, Col, Container, Modal, Row } from 'react-bootstrap';
import { PDF_ICON } from '../CommonServices/commonFunctions';
import { useReactToPrint } from 'react-to-print';
import { numberToLetter } from './ItemReportsHelper';
import masterService from '../CommonServices/masterService';

const SchemeThreeFourCoreReport = ({
    item,
    data,
    getTotalsFunc,
    getGrandTotalFunc,
    getDetailsData,
    showModal,
    setShowModal,
    modalData,
    modalTable,
    getValuesFunc,
    isModal }) => {

    const [title, setTitle] = useState("TwoLevelReport");
    const getItemNameBySchemeName = (code) => {
        masterService.getItemNameBySchemeName(code).then(res => {
            setTitle(res.data)
        })
    }

    useEffect(() => {
        getItemNameBySchemeName(item)
    }, [])
    const componentRef = useRef();

    const handlePrint = useReactToPrint({
        content: () => componentRef?.current,
        documentTitle: title,
        pageStyle: { size: 'A4' }
    });

    const getTotals = (elements, cmoId) => {
        return (<>
            {
                getTotalsFunc(elements, cmoId, getDetailsData)
            }
        </>)
    }

    const getGrandTotals = () => {
        return (<>
            {
                getGrandTotalFunc(data, getDetailsData)
            }
        </>)
    }

    const getSummaryPdf = (key) => {
        masterService.viewSchemeSummary4and5Pdf(key).then(res => {
            if (res.data) {
                const url = window.URL.createObjectURL(new Blob([res.data], { type: "application/pdf" }));
                let tab = window.open();
                tab.location.href = url;
            }
        });
    };
    const getItemPdf = (key) => {
        masterService.viewSchemeItem4and5Pdf(key).then(res => {
            if (res.data) {
                const url = window.URL.createObjectURL(new Blob([res.data], { type: "application/pdf" })
                );
                let tab = window.open();
                tab.location.href = url;
            }
        });

    };

    return (<>
        {
            isModal ? <></> : <>

                <FormHeader
                    formHeading=""></FormHeader>
                <Container fluid
                    className='outer-page-content-container-big-large-withoutstyle'>
                    <Row className='mb-4'>
                        <Col xs={12} sm={12} md={12} lg={12} xl={12}
                            xxl={12} className="page-titlespacing mb-0 ">
                            <div
                                className="inner-herbpage-service-title-menu m-0">
                                <h1 className=''>{title}

                                </h1>
                            </div>
                        </Col> </Row>

                </Container>
            </>
        }

        <Container className={isModal ? "" : "outer-page-content-container-big-large"}>
            {
                isModal ? <></> : <StickyRowTopStrip />
            }
            {
                isModal ? <></> : <>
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
                                        getSummaryPdf(item)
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
                                    onClick={() => { getItemPdf(item) }}
                                >
                                    <PDF_ICON /> &nbsp;
                                    Detailed
                                </Button>
                            </div>
                        </Col>
                    </Row>
                </>
            }


            <div className="daitable" ref={componentRef}>
                {
                    (data.names && data.collect) && <table className="table table-bordered table-hover" size="xl">
                        <thead>
                            <tr>
                                <th colSpan={item == 3 ? 9 : item == 4 ? 6 : 5}>{title}</th>
                            </tr>
                            {
                                (item == 3 || item == 4) ? <>
                               
                                    <th className='p-3'>S.No.</th>
                                    <th className='p-3'>Name</th>
                                    <th className='p-3'>Total</th>
                                    <th className='p-3'>Completed</th>
                                    <th className='p-3'>Work In Progress</th>
                                    <th className='p-3'>Not Started</th>
                                </> : <></>
                            }
                            {
                                item == 3 ? <>
                                    <th className='p-3'>Scheme Continued With Same Name</th>
                                    <th className='p-3'>Continued With Change Of Name</th>
                                    <th className='p-3'>Scheme Discontinued</th>
                                </> : <></>
                            }
                            {
                                (item == 5) ? <>
                                    <th className='p-3'>S.No.</th>
                                    <th className='p-3'>Name of the GoAP Department</th>
                                    <th className='p-3'>Total Issues</th>
                                    <th className='p-3'>Active Issues</th>
                                    {/* <th className='p-3'>Issues on Hold</th> */}
                                    <th className='p-3'>Closed Issues</th>
                                </> : <></>
                            }
                        </thead>
                        <tbody>
                            {
                                data?.names.map((x, index) => <>
                                    {item == 4 &&
                                        <tr>
                                            <td style={{ backgroundColor: "rgb(185, 185, 189)", fontWeight: "bold", textAlign: "center" }}>{numberToLetter(index + 1)}</td>
                                            <td style={{ backgroundColor: "rgb(185, 185, 189)", fontWeight: "bold", textAlign: "left" }}><span
                                            >{x}</span></td>
                                            {
                                                getTotals(data.collect[x], data.collect[x][0].cmo)
                                            }

                                        </tr>
                                    }
                                    {
                                        getValuesFunc(data.collect[x], getDetailsData)
                                    }
                                </>)
                            }
                            <tr>
                                <td style={{ backgroundColor: "rgb(185, 185, 189)", fontWeight: "bold", textAlign: "center" }} colSpan={2}>
                                    <span>
                                        Grand Total
                                    </span>
                                </td>
                                {
                                    getGrandTotals()
                                }
                            </tr>

                        </tbody>
                    </table>
                }
            </div>

            <SchemeThreeFourCoreModal
                show={showModal}
                setShow={() => { setShowModal(false) }}
                data={modalData}
                heading={title}
                modalTable={modalTable}
            />

        </Container>
    </>)

}
export default SchemeThreeFourCoreReport;

const SchemeThreeFourCoreModal = ({ modalTable, show, setShow, data, heading }) => {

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
                    <Col xs={12} sm={12} md={10} lg={10}
                        xl={10} xxl={10}>
                    </Col>
                    <Col xs={12} sm={12} md={2} lg={2} xl={2}
                        xxl={2}>
                        {/* <div 
                        className='d-flex justify-content-end align-items-center'>
                            <Button 
                            className='me-3' variant='outline-danger' 
                            onClick={() => { handlePrint() }}> <PDF_ICON /> 
                            </Button>
                        </div> */}
                    </Col>
                </Row>  <Container>

                    <div className="daitable"
                        ref={componentRef}>
                        {
                            (data.names && data.collect) && (
                                data.names.length == 0 ? <>
                                    <Row>
                                        <Col xs={12} sm={12} md={12}
                                            lg={12} xl={12} xxl={12}>
                                            <h1 className='text-danger p-5'
                                                style={{ textAlign: "center" }}>No Data Found
                                            </h1>
                                        </Col> </Row>

                                </> : <>
                                    {
                                        modalTable(data)
                                    }
                                </>)
                        }     </div>

                </Container>
            </Modal.Body>
        </Modal>


    )
}

