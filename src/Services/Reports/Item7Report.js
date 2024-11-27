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
import Item7SummaryModal from './Item7SummaryModal';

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
                })));
        });

    },
        []);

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


    const getSummaryPdf = (key) => {
        masterService.viewItemSevenSummaryPdf(key).then(res => {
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
            Cell: ({ cell: { value } }) => (<div
                className='d-flex justify-content-center align-items-center'>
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
                        getDetailsPdf(value)
                    }}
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
                                <Button variant="danger" style={{ float: 'right' }}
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
                                            <td colSpan={2} style={{
                                                textAlign: "center",
                                                fontWeight: "bold"
                                            }}>Total</td>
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
                    (code && heading) && <Item7SummaryModal
                        show={showModal} setShow={setShowModal} code={code}
                        heading={heading} />
                }
            </Container >  </>)




}
export default Item7Report;