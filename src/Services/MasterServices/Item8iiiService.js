import React, { useEffect, useState } from "react";
import { Col, Container, Row, Form, Button, Modal, Table } from "react-bootstrap";
import FormHeader from "../../Components/Header/FormHeader";
import StickyRowTopStrip from "../../Components/utils/StickyRowTopStrip";
import masterService from "../CommonServices/masterService";
import * as FileSaver from "file-saver";
import REGTable from "../Tables/RegularTable";
import { EXECEL_ICON, PDF_ICON } from "../CommonServices/commonFunctions";

const Item8iiiService = ({ isModal, isHistoryModal }) => {

    const data = [
        {
            title: "All Data",
            type: "all",
            fileName: "Loans Data"
        },
        {
            title: "Department wise Excel",
            type: "dept",
            fileName: "Department wise Loans Data"
        },
        {
            title: "Lender wise Excel",
            type: "lender",
            fileName: "Lender wise Loans Data"
        },
        {
            title: "Borrower wise Excel",
            type: "borrow",
            fileName: "Borrower wise Loans Data"
        }
    ]

    const columns = [
        {
            id: 'sno',
            Header: () => <div style={{ textAlign: 'center' }}>S.No.</div>,
            accessor: (originalRow, index) => index + 1,
            Cell: ({ cell: { value } }) => (<div className=''>{value}</div>),
            width: "5%",
        },
        {
            id: 'name',
            Header: () => <div style={{ textAlign: 'center' }}>Name</div>,
            accessor: (originalRow, index) => originalRow,
            Cell: ({ cell: { value } }) => (<div className=''>{value?.title}</div>),
            width: "75%",
        },
        {
            id: 'button-excel',
            Header: () => <div style={{ textAlign: 'center' }}>Excel</div>,
            accessor: (originalRow, index) => originalRow,
            Cell: ({ cell: { value } }) => (<div style={{ textAlign: 'center' }}>
                <EXECEL_ICON
                    className="text-success"
                    size="20"
                    onClick={() => {
                        masterService.getExcel(value?.type).then(res => {
                            const blob = new Blob([res.data], {
                                type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
                            });
                            FileSaver.saveAs(blob, `${value?.fileName}.xlsx`);
                        })
                    }}

                />
            </div>),
            width: "10%",
        },
        {
            id: 'button-pdf',
            Header: () => <div style={{ textAlign: 'center' }}>PDF</div>,
            accessor: (originalRow, index) => originalRow,
            Cell: ({ cell: { value } }) => (<div style={{ textAlign: 'center' }}>
                <PDF_ICON
                    className="text-danger"
                    size="20"
                    onClick={() => {
                        masterService.getPdf(value?.type).then(res => {
                            if (res.data) {
                                const url = window.URL.createObjectURL(new Blob([res.data], { type: "application/pdf" }));
                                let tab = window.open();
                                tab.location.href = url;
                            }
                        })
                    }}

                />
            </div>),
            width: "10%",
        },

    ]

    const [title, setTitle] = useState("8(ii) - Review of Financial Position along with FPS");

    const getItemNameBySchemeName = (code) => {
        masterService.getItemNameBySchemeName(code).then(res => {
            setTitle(res.data)
        })
    }

    useEffect(() => {
        getItemNameBySchemeName("8(iii)");
    }, [])

    return (
        <>
            {
                isModal ? <>
                </> : <>
                    <FormHeader />
                    <Container fluid className='outer-page-content-container-big-large-withoutstyle'>
                        <Row className='mb-4'>
                            <Col xs={12} sm={12} md={12} lg={12} xl={12}
                                xxl={12} className="page-titlespacing mb-0 ">
                                {/* <div className="inner-herbpage-service-title-menu m-0">
                                    <h1>8(iii) Review of Financial Position along with FPS - Details</h1>
                                </div> */}
                            </Col>
                        </Row>
                    </Container>
                </>
            }

            <Container className={isModal ? "" : "outer-page-content-container-big-large "}>
                {
                    isModal ? <>

                    </> : <>
                        <StickyRowTopStrip
                            title={title}
                        />
                    </>
                }

                <Row>
                    <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                        <REGTable
                            columns={columns}
                            data={data}
                        />
                    </Col>
                </Row>
            </Container >
        </>
    )

}
export default Item8iiiService;
