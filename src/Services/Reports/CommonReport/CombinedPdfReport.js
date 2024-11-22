import React, { useEffect, useState } from 'react';
import { Button, Col, Container, Row } from "react-bootstrap";
import FormHeader from "../../../Components/Header/FormHeader";
import StickyRowTopStrip from "../../../Components/utils/StickyRowTopStrip";
import { PDF_ICON } from "../../CommonServices/commonFunctions";
import masterService from "../../CommonServices/masterService";
import REGTable from "../../Tables/RegularTable";


function CombinedPdfReport() {
    const [departments, setDepartments] = useState([]);
    const [filteredData, setFilteredData] = useState([]);
    const deptCode = localStorage.getItem("deptCode")

    const getPdf = (code) => {
        masterService.getCombinedPdf(code).then(res => {
            if (res.data) {
                const url = window.URL.createObjectURL(new Blob([res.data], { type: "application/pdf" }));
                let tab = window.open();
                tab.location.href = url;
                console.log('resp', url);

            }
        })
    }

    const columns = [
        {
            id: "S.No",
            Header: () => <div style={{ textAlign: "center" }}>S.No</div>,
            Footer: "",
            accessor: (originalRow, index) => index + 1,
            Cell: ({ cell: { value } }) => (
                <div style={{ textAlign: "center" }}>
                    {value}</div>
            ),
            width: "5%",
        },
        {
            Header: 'Department',
            accessor: 'descriptionLong',
            Cell: ({ cell: { value } }) => (< div
                className="">
                <b>
                    {value}
                </b>
            </div>),
            width: "80%",
        },

        // {
        //     id: "Action",
        //     Header: () => <div style={{ textAlign: "left" }}>Action</div>,

        //     accessor: (originalRow, index) => (
        //         <div style={{ textAlign: "left" }}>
        //             <VIEW_ICON
        //                 size="20"
        //                 className="text-primary"
        //                 onClick={() => {
        //                     onClickPdfView(originalRow);
        //                 }}
        //             />
        //             {/* <REMOVE_ICON size="20" className="text-danger" onClick={() => {
        //                 setRow(originalRow)
        //                 setCancelIndex(index)
        //                 setShow(true)
        //             }} /> */}
        //         </div>
        //     ),
        //     button: true,
        // },
        {
            Header: 'Details',
            accessor: 'deptId',
            Cell: ({ cell: { value } }) => (<div className='d-flex justify-content-center align-items-center'>
                <Button
                    variant="outline-danger"
                    onClick={() => { getPdf(value) }}
                >
                    <PDF_ICON />
                </Button>
            </div>),
            width: "15%",
        },
    ];

    const getDeptListMaster = () => {
        if (deptCode == 0) {
            masterService.getDeptListMaster().then(res => {
                setDepartments(res.data)
                setFilteredData(res.data)
            }
            )
        }
        else {
            masterService.getDeptListMasterByCode(deptCode).then(res => {
                setDepartments(res.data)
                setFilteredData(res.data)
            })
        }
    }

    const sortData = (dept) => {
        if (dept == 'all') {
            setFilteredData(departments)
        }
        else {
            setFilteredData(departments?.filter(x => x.deptId == dept))
        }
    }

    const sortDataLoaded = (dept, data) => {
        if (dept == 'all') {
            setFilteredData(data)
        } else {
            setFilteredData(data?.filter(x => x.deptId == dept))
        }
    }

    useEffect(() => {
        getDeptListMaster();
    }, []);
    return (
        <>
            <FormHeader formHeading=""></FormHeader>
            <Container fluid className='outer-page-content-container-big-large-withoutstyle'>
                <Row className='mb-4'>
                    <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12} className="page-titlespacing mb-0 ">
                        {/* <div className="inner-herbpage-service-title-menu m-0">
                            <h1 className=''>Department Summary</h1>
                        </div> */}
                    </Col>
                </Row>
            </Container>
            <Container className="outer-page-content-container-big-large ">
                <StickyRowTopStrip title={"Department Reports"} />
                <Row className="m-2 mb-2">
                    <Col xs={12} sm={12} md={4} lg={4} xl={4} xxl={4}>
                        <label class="fw-bold" htmlFor="filter2"> Department: </label>
                        <select
                            className="form-control"
                            name='filter2'
                            onChange={e => {
                                sortData(e.target.value)
                            }}
                        >
                            <option value='all'>ALL</option>
                            {
                                departments.map(x => <>
                                    <option value={x?.deptId}>{x?.descriptionLong}</option>
                                </>)
                            }
                        </select>
                    </Col>
                </Row>

                <Row className="mt-2">

                    <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                        <REGTable
                            columns={columns}
                            data={filteredData}
                            pagination={true}
                            paginationPerPage="10"
                            persistTableHead={true}
                            hideExcel={true}
                        />
                    </Col>
                </Row>
            </Container >
        </>
    )
}

export default CombinedPdfReport
