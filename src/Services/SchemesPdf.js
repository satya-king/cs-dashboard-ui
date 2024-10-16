import React, { useEffect, useState } from 'react'
import { Button, Col, Container, Row } from 'react-bootstrap';
import masterService from './CommonServices/masterService';
import { PDF_ICON } from './CommonServices/commonFunctions';
import FormHeader from '../Components/Header/FormHeader';
import StickyRowTopStrip from '../Components/utils/StickyRowTopStrip';
import RTableCustom from './Tables/RTableCustom';

function SchemesPdf() {

    const getCombinedPdf = (url) => {
        masterService.viewSchemeCombinedPdf(url).then(res => {
            if (res.data) {
                const url = window.URL.createObjectURL(new Blob([res.data], { type: "application/pdf" }));
                let tab = window.open();
                tab.location.href = url;
            }
        })
    }

    const getPdf = (url) => {
        masterService.downloandSchemePdf(url).then(res => {
            if (res.data) {
                const url = window.URL.createObjectURL(new Blob([res.data], { type: "application/pdf" }));
                let tab = window.open();
                tab.location.href = url;
            }
        })
    }

    const getSummaryPdf = (key) => {
        masterService.viewSchemeSummaryPdf(key).then(res => {
            if (res.data) {
                const url = window.URL.createObjectURL(new Blob([res.data], { type: "application/pdf" }));
                let tab = window.open();
                tab.location.href = url;
            }
        })
    }

    const columns = [
        {
            Header: 'Sl.No',
            accessor: (originalRow, i) => <>{i + 1}</>
        },
        {
            Header: 'Item',
            accessor: 'item',
        },
       
        {
            Header: 'Summary',
            accessor: 'action2',
            Cell: ({ cell: { value } }) => (<div className='d-flex justify-content-center align-items-center'>
                <Button
                    variant="outline-danger"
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
                    variant="outline-danger"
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
                    variant="outline-danger"
                    onClick={() => { getCombinedPdf(value) }}
                >
                    <PDF_ICON />
                </Button>
            </div>),
        },
    ]

    // const data = [
    //     {
    //         scheme: "Progress on 49 Priority Indicated Subjects (NON-FINANCIAL)",
    //         action: "getItem2APdf",
    //         action2: "2A",
    //     },
    //     {
    //         scheme: "Priority Outside Indicated Subjects",
    //         action: "getItem2BPdf",
    //         action2: "2B",
    //     },
    //     // {
    //     //     scheme: "2c",
    //     //     action: "getItem2BPdf"
    //     // },
    // ]

    const [data, setData] = useState([]);

    useEffect(() => {
        masterService.getPdfSchemeItems().then(res => {
            setData( res.data.map(x => {
                return (
                    {
                        item: x?.itemName + ' - ' + x?.itemDescription,
                        action: `getItem${x?.itemName}Pdf`,
                        action2: x?.itemName,
                        action3: x?.itemName,
                    }
                )
            }));
        })
    }, [])

    return (
        <>
            <FormHeader formHeading=""></FormHeader>
            <Container className='outer-page-content-container-big-large-withoutstyle'>
                <Row className='mb-3'>
                    <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12} className="page-titlespacing">
                        <div className="inner-herbpage-service-title-menu">
                            <h1 style={{ paddingtop: '-40px !important' }}> Documents for Items </h1>
                        </div>
                    </Col>
                </Row>
            </Container>

            <Container className="outer-page-content-container">
                <StickyRowTopStrip />
                {/* <h5 style={{ fontWeight: 'bold' }}>Schemes :</h5>
                <Row className='mt-3 d-flex flex-row justify-content-start'>
                    <Col xs={12} sm={12} md={5} lg={5} xl={5} xxl={5} className=''>
                        <p style={{ fontWeight: 'bold' }}> Scheme 2A</p>
                    </Col>
                    <Col xs={12} sm={12} md={7} lg={7} xl={7} xxl={7}>
                        <Button
                            variant="outline-danger"
                            onClick={() => { getPdf("getItem2APdf") }}
                        >
                            <PDF_ICON />
                        </Button>
                    </Col>
                </Row>
                <Row className=' d-flex flex-row justify-content-start'>
                    <Col xs={12} sm={12} md={5} lg={5} xl={5} xxl={5} className=''>
                        <p style={{ fontWeight: 'bold' }}> Scheme 2B</p>
                    </Col>
                    <Col xs={12} sm={12} md={7} lg={7} xl={7} xxl={7}>
                        <Button
                            variant="outline-danger"
                            onClick={() => { getPdf("getItem2BPdf") }}
                        >
                            <PDF_ICON />
                        </Button>
                    </Col>
                </Row> */}


                <RTableCustom
                    columns={columns || []}
                    data={data || []}
                />


            </Container >

        </>
    )
}

export default SchemesPdf
