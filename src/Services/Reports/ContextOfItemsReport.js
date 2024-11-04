import { Field, Formik } from 'formik';
import React, { useEffect, useState } from 'react';
import { Button, Col, Container, Modal, Row } from "react-bootstrap";
import * as Yup from 'yup';
import { BiPlusCircle } from 'react-icons/bi';
import masterService from '../CommonServices/masterService';
import { EDIT_ICON, isValidNumberWithZero, showNotification, VIEW_ICON } from '../CommonServices/commonFunctions';
import FormHeader from '../../Components/Header/FormHeader';
import StickyRowTopStrip from '../../Components/utils/StickyRowTopStrip';
import REGTable from '../Tables/RegularTable';
import { useHistory } from 'react-router-dom';




const ContextOfItemsReport = ({ props, homeScreen }) => {
    const [schemeMasterData, setSchemeMasterData] = useState([]);
    const [cancelIndex, setCancelIndex] = useState('')
    const [row, setRow] = useState('')
    const [schemMaxId, setSchemMaxId] = useState();
    const history = useHistory();

    const [initialValues, setInitialValues] = useState({
        itemId: "",
        itemName: "",
        itemSlNo: schemMaxId,
        itemDescription: "",
        isEdit: false,
    });

    const columns = [

        {
            id: "Item Sl.No",
            Header: () => <div style={{ textAlign: "center" }}>Sl.No</div>,
            Footer: "",
            accessor: (originalRow, index) => originalRow?.itemSlNo,
            Cell: ({ cell: { value } }) => (
                <div style={{ textAlign: "center" }}>{value}</div>
            ),
        },
        {
            id: "Item Id",
            Header: () => <div style={{ textAlign: "center" }}>Item Id</div>,

            Footer: "",
            accessor: (originalRow, index) => originalRow?.itemId,
            Cell: ({ cell: { value } }) => (
                <div style={{ textAlign: "center" }}>{value}</div>
            ),
        },

        // {
        //     id: "Item Name",
        //     Header: () => <div style={{ textAlign: "left" }}>Item Name</div>,

        //     Footer: "",
        //     accessor: (originalRow, index) => originalRow?.itemName,
        //     Cell: ({ cell: { value } }) => (
        //         <div style={{ textAlign: "left" }}>{value}</div>
        //     ),
        // },
        {
            id: "Item",
            Header: () => <div style={{ textAlign: "left" }}>Item ( Name + Description )</div>,

            Footer: "",
            accessor: (originalRow, index) => originalRow?.itemName + ' - ' + originalRow?.itemDescription,
            Cell: ({ cell: { value } }) => (
                <div style={{ textAlign: "left" }}>{value}</div>
            ),
        },


        {
            id: "Action",
            Header: () => <div style={{ textAlign: "center" }}>Action</div>,
            accessor: (originalRow) => (
                <div style={{ textAlign: "center" }}>
                    {[1, 2, 3, 4, 5, 6, 7].includes(originalRow?.itemId) ?
                        <Button size='sm' data-tip="View" variant="primary"
                            onClick={() => {
                                if (originalRow?.itemId === 1) {
                                    history.push("/ItemOneStatusReport");
                                }
                                else if (originalRow?.itemId === 2) {
                                    history.push("/PSWiseReport")
                                }
                                else if (originalRow?.itemId === 3) {
                                    history.push("/ItemThreeReport")
                                }
                                else if (originalRow?.itemId === 4) {
                                    history.push("/ItemFourReport")
                                }
                                else if (originalRow?.itemId === 5) {
                                    history.push("/ItemFiveReport")
                                }
                                else if (originalRow?.itemId === 6) {
                                    history.push("/ItemSixReport")
                                }
                                else if (originalRow?.itemId === 7) {
                                    history.push("/ItemSevenReport")
                                }
                            }}
                        >
                            {[1, 2, 3, 4, 5, 6, 7].includes(originalRow?.itemId) && <VIEW_ICON />}
                        </Button>
                        : '-'}
                </div>
            ),
            button: true,
        }
    ];

    const getSchemeMst = () => {
        masterService.getSchemeItemMst().then((res) => {
            setSchemeMasterData(res?.data);
        });
    };
    const getMaximumSchemeId = () => {
        masterService.getMaxSchemeItemId().then((res) => {
            setSchemMaxId(res?.data);
        });
    };


    useEffect(() => {
        getSchemeMst();
        getMaximumSchemeId();
    }, []);






    const localHistory = window.history;


    return (
        <>
            <div>
                <FormHeader formHeading=""></FormHeader>
                <Container fluid className='outer-page-content-container-big-large-withoutstyle'>
                    <Row className='mb-4'>
                        <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12} className="page-titlespacing mb-0 ">
                            <div className='d-flex justify-content-between'>
                                <div className="inner-herbpage-service-title-menu m-0">
                                    <h1 className=''>Context Of Items Report</h1>
                                </div>

                            </div>
                        </Col>
                    </Row>
                </Container>

                <Container fluid className='outer-page-content-container-big-large'>
                    <StickyRowTopStrip />
                    <Row className="mb-2">
                        <Col xs={12} sm={12} md={12} lg={9} xl={9} xxl={9}>
                        </Col>
                        <Col xs={12} sm={12} md={3} lg={3} xl={3} xxl={3} style={{ textAlign: 'right' }} >
                        </Col>
                    </Row>



                    <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12} className="mt-2 daitable">
                        <REGTable
                            columns={columns}
                            data={schemeMasterData}
                            pagination={true}
                            paginationPerPage="10"
                            persistTableHead={true}
                        />
                    </Col>
                    {/* </Row> */}
                </Container>



            </div>
        </>

    )
}
export default ContextOfItemsReport;