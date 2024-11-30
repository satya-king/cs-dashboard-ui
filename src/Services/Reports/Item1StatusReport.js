import React, { useEffect, useRef, useState } from 'react';
import { Button, Col, Container, Row } from "react-bootstrap";
import { useReactToPrint } from 'react-to-print';
import FormHeader from '../../Components/Header/FormHeader';
import StickyRowTopStrip from '../../Components/utils/StickyRowTopStrip';
import { PDF_ICON } from '../CommonServices/commonFunctions';
import masterService from '../CommonServices/masterService';
import { numberToLetter } from './ItemReportsHelper';

const Item1StatusReport = ({ isModal }) => {

    const [data, setData] = useState({});
    const [modalData, setModalData] = useState({});
    const [showModal, setShowModal] = useState(false);
    const [title, setTitle] = useState("TwoLevelReport");
    const getItemNameBySchemeName = (code) => {
        masterService.getItemNameBySchemeName(code).then(res => {
            setTitle(res.data)
        })
    }
    let serialNumber = 1;
    useEffect(() => {
        masterService.getItem1Summary('1A').then(res => {
            console.log('xyz', res.data);
            setData(res.data)
        })
        getItemNameBySchemeName("1")
    }, [])

    const getDetailsData4 = ({ cmo, status, deptId }) => {
        // getScheme4Report({
        //     cmo: cmo,
        //     status: status,
        //     deptId: deptId
        // });
        // setShowModal(true)
    }

    const componentRef = useRef();

    const handlePrint = useReactToPrint({
        content: () => componentRef?.current,
        documentTitle: title,
        pageStyle: { size: 'A4' }
    });

    const getCmoTotal = (data, key) => {
        let temp = {
            yes: data.map(x => (x[key] == "Yes" ? 1 : 0)).reduce((i, j) => parseFloat(i) + parseFloat(j)),
            no: data.map(x => (x[key] == "No" ? 1 : 0)).reduce((i, j) => parseFloat(i) + parseFloat(j)),
        }
        return `${temp.yes + temp.no}/${temp.yes}/${temp.no}`
    }

    const getGrandTotal = (data, key) => {
        let temp = {
            yes: data.names.map(y => data.collect[y].map(x => (x[key] == "Yes" ? 1 : 0)).reduce((i, j) => parseFloat(i) + parseFloat(j))).reduce((i, j) => parseFloat(i) + parseFloat(j)),
            no: data.names.map(y => data.collect[y].map(x => (x[key] == "No" ? 1 : 0)).reduce((i, j) => parseFloat(i) + parseFloat(j))).reduce((i, j) => parseFloat(i) + parseFloat(j)),
        }
        // return `${temp.yes + temp.no}/${temp.yes}/${temp.no}`
        return `Y:${temp.yes}\nN:${temp.no}`
    }

    const getSummaryPdf = () => {
        masterService.viewItemOneSummaryPdf().then(res => {
            if (res.data) {
                const url = window.URL.createObjectURL(new Blob([res.data], { type: "application/pdf" }));
                let tab = window.open();
                tab.location.href = url;
            }
        });
    };

    const getItemPdf = () => {
        masterService.viewItemOneDetailsPdf().then(res => {
            if (res.data) {
                const url = window.URL.createObjectURL(new Blob([res.data], { type: "application/pdf" }

                ));
                let tab = window.open();
                tab.location.href = url;
            }
        });
    };


    return (
        <>
            {
                isModal ? <></> : <>
                    <FormHeader />
                    <Container fluid className='outer-page-content-container-big-large-withoutstyle'>
                        <Row className='mb-4'>
                            <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12} className="page-titlespacing mb-0 ">
                                <div className="inner-herbpage-service-title-menu m-0">
                                    <h1 className=''>{title}</h1>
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
                        <Row className='mb-2'>
                            <Col xs={12} sm={12} md={10} lg={10} xl={10} xxl={10}> </Col>
                            <Col xs={12} sm={12} md={1} lg={1} xl={1} xxl={1}>
                                <div className='d-flex justify-content-end align-items-center'>
                                    <Button
                                        variant="warning"
                                        size='sm'
                                        onClick={() => {
                                            getSummaryPdf()
                                        }}
                                    >
                                        <PDF_ICON /> &nbsp;Summary
                                    </Button>
                                </div>

                            </Col>
                            <Col xs={12} sm={12} md={1} lg={1} xl={1} xxl={1}>
                                <div className='d-flex justify-content-end align-items-center'>
                                    <Button
                                        variant="warning" size='sm'
                                        onClick={() => { getItemPdf() }}
                                    >
                                        <PDF_ICON /> &nbsp;Detailed
                                    </Button>
                                </div>
                            </Col>
                        </Row>
                    </>
                }


                <div className="daitable" ref={componentRef}>
                    {
                        (data.names && data.collect) &&
                        <table className="table table-bordered table-hover" size="xl">
                            <thead>
                        {/* <table className="table table-bordered table-hover" size="xl" style={{ display: 'block', maxHeight: '800px', overflowY: 'auto' }}>
                             <thead style={{ position: 'sticky', top: 0, backgroundColor: '#f8f9fa', zIndex: 1 }}> */}
                                <tr>
                                    <th colSpan={9}>{title}</th>
                                </tr>

                                <tr>
                                    <th className='p-3' rowSpan={2}>S.No.</th>
                                    <th className='p-3' rowSpan={2}>Department</th>

                                    <th className='p-3' colSpan={3}>(A) Vision Document</th>

                                    <th className='p-3' colSpan={4}>(B) GSDP Sensitization</th>
                                </tr>

                                <tr>
                                    <th className='p-3'>Draft Vision Document received </th>
                                    <th className='p-3'>Feedback on Vision document submitted</th>
                                    <th className='p-3'>Vision Action Plan for Swarna Andhra @ 2047 prepared</th>

                                    <th className='p-3'>GSDP calculation done</th>
                                    <th className='p-3'>Identified any Economic Indicators</th>
                                    <th className='p-3'>Identified any Social Indicators</th>
                                    <th className='p-3'>Department Identified KPI's for the Progress every Quarter</th>
                                </tr>

                            </thead>
                            <tbody>
                                {
                                    data?.names.map((x, index) => <>
                                        {/* <tr>
                                            <td style={{ backgroundColor: "rgb(185, 185, 189)", fontWeight: "bold", textAlign: "center" }}>{numberToLetter(index + 1)}</td>
                                            <td style={{ backgroundColor: "rgb(185, 185, 189)", fontWeight: "bold", textAlign: "left" }}><span
                                            >{x}</span></td>

                                            <td style={{ backgroundColor: "rgb(185, 185, 189)", fontWeight: "bold", textAlign: "center" }}>{getCmoTotal(data.collect[x], `q1status`)}</td>
                                            <td style={{ backgroundColor: "rgb(185, 185, 189)", fontWeight: "bold", textAlign: "center" }}>{getCmoTotal(data.collect[x], `q2status`)}</td>
                                            <td style={{ backgroundColor: "rgb(185, 185, 189)", fontWeight: "bold", textAlign: "center" }}>{getCmoTotal(data.collect[x], `q3status`)}</td>

                                            <td style={{ backgroundColor: "rgb(185, 185, 189)", fontWeight: "bold", textAlign: "center" }}>{getCmoTotal(data.collect[x], `q4status`)}</td>
                                            <td style={{ backgroundColor: "rgb(185, 185, 189)", fontWeight: "bold", textAlign: "center" }}>{getCmoTotal(data.collect[x], `q5status`)}</td>
                                            <td style={{ backgroundColor: "rgb(185, 185, 189)", fontWeight: "bold", textAlign: "center" }}>{getCmoTotal(data.collect[x], `q6status`)}</td>
                                            <td style={{ backgroundColor: "rgb(185, 185, 189)", fontWeight: "bold", textAlign: "center" }}>{getCmoTotal(data.collect[x], `q7status`)}</td>

                                        </tr> */}
                                        {
                                            data.collect[x].map((y, id) => <>
                                                <tr>
                                                    {/* <td style={{ textAlign: "center" }}>{id + 1}</td> */}
                                                    <td style={{ textAlign: "center" }}>{serialNumber++}</td>
                                                    <td>{y?.descriptionLong}</td>

                                                    <td style={{ textAlign: "center" }}>{y?.q1status}</td>
                                                    <td style={{ textAlign: "center" }}>{y?.q2status}</td>
                                                    <td style={{ textAlign: "center" }}>{y?.q3status}</td>

                                                    <td style={{ textAlign: "center" }}>{y?.q4status}</td>
                                                    <td style={{ textAlign: "center" }}>{y?.q5status}</td>
                                                    <td style={{ textAlign: "center" }}>{y?.q6status}</td>
                                                    <td style={{ textAlign: "center" }}>{y?.q7status}</td>
                                                </tr>
                                            </>)
                                        }

                                        {/* {
                                        getValuesFunc(data.collect[x], getDetailsData)
                                    } */}
                                    </>)
                                }
                                <tr>
                                    <td style={{ backgroundColor: "rgb(185, 185, 189)", fontWeight: "bold", textAlign: "center" }} colSpan={2}>
                                        <span>Grand Total</span>
                                    </td>
                                    <td style={{ backgroundColor: "rgb(185, 185, 189)", fontWeight: "bold", textAlign: "center" }}>{getGrandTotal(data, `q1status`)}</td>
                                    <td style={{ backgroundColor: "rgb(185, 185, 189)", fontWeight: "bold", textAlign: "center" }}>{getGrandTotal(data, `q2status`)}</td>
                                    <td style={{ backgroundColor: "rgb(185, 185, 189)", fontWeight: "bold", textAlign: "center" }}>{getGrandTotal(data, `q3status`)}</td>

                                    <td style={{ backgroundColor: "rgb(185, 185, 189)", fontWeight: "bold", textAlign: "center" }}>{getGrandTotal(data, `q4status`)}</td>
                                    <td style={{ backgroundColor: "rgb(185, 185, 189)", fontWeight: "bold", textAlign: "center" }}>{getGrandTotal(data, `q5status`)}</td>
                                    <td style={{ backgroundColor: "rgb(185, 185, 189)", fontWeight: "bold", textAlign: "center" }}>{getGrandTotal(data, `q6status`)}</td>
                                    <td style={{ backgroundColor: "rgb(185, 185, 189)", fontWeight: "bold", textAlign: "center" }}>{getGrandTotal(data, `q7status`)}</td>
                                </tr>

                            </tbody>
                        </table>
                    }
                </div>
            </Container >
        </>
    )
};

export default Item1StatusReport;
