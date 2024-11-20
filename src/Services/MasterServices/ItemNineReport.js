import React, { useEffect, useState } from 'react';
import FormHeader from '../../Components/Header/FormHeader';
import { Button, Col, Container, Modal, Row, Table } from 'react-bootstrap';
import StickyRowTopStrip from '../../Components/utils/StickyRowTopStrip';
import { BsFillPlusCircleFill } from 'react-icons/bs';
import masterService from '../CommonServices/masterService';
import REGTable from '../Tables/RegularTable';

const ItemNineReport = ({ isModal }) => {

    const title = "ItemNineReport";
    const [data, setData] = useState([]);

    const getData = () => {
        masterService.getItem9SummarySecWise().then(res => {
            setData(res.data)
        })
    }

    const columns = [
        {
            id: "S.No",
            width: "5%",
            Header: () => <div style={{ textAlign: "center" }}>S.No</div>,
            Footer: "",
            accessor: (originalRow, index) => index + 1,
            Cell: ({ cell: { value } }) => (<div style={{ textAlign: "center" }}>{value}</div>),
        },
        {
            id: "Secretariat Department",
            width: "20%",
            Header: () => <div style={{ textAlign: "center" }}>Secretariat Department</div>,
            Footer: "",
            accessor: (originalRow, index) => originalRow?.secDeptName,
            Cell: ({ cell: { value } }) => (<div style={{ textAlign: "left" }}>{value}</div>),
        },
        {
            id: "Department/HOD",
            width: "20%",
            Header: () => <div style={{ textAlign: "center" }}>Department/HOD</div>,
            Footer: "",
            accessor: (originalRow, index) => originalRow?.deptName,
            Cell: ({ cell: { value } }) => (<div style={{ textAlign: "left" }}>{value}</div>),
        },

        {
            id: "A Project Name",
            width: "10%",
            Header: () => <div style={{ textAlign: "center" }}>Project Name</div>,
            Footer: "",
            accessor: (originalRow, index) => originalRow?.aprojectName,
            Cell: ({ cell: { value } }) => (<div style={{ textAlign: "left" }}>{value}</div>),
        },
        {
            id: "A Project Cost",
            width: "10%",
            Header: () => <div style={{ textAlign: "center" }}>Project Cost</div>,
            Footer: "",
            accessor: (originalRow, index) => originalRow?.acost,
            Cell: ({ cell: { value } }) => (<div style={{ textAlign: "center" }}>{value}</div>),
        },

        {
            id: "B Project Name",
            width: "10%",
            Header: () => <div style={{ textAlign: "center" }}>Project Name</div>,
            Footer: "",
            accessor: (originalRow, index) => originalRow?.bprojectName,
            Cell: ({ cell: { value } }) => (<div style={{ textAlign: "left" }}>{value}</div>),
        },
        {
            id: "B Project Cost",
            width: "10%",
            Header: () => <div style={{ textAlign: "center" }}>Project Cost</div>,
            Footer: "",
            accessor: (originalRow, index) => originalRow?.bcost,
            Cell: ({ cell: { value } }) => (<div style={{ textAlign: "center" }}>{value}</div>),
        },

        {
            id: "C Project Name",
            width: "10%",
            Header: () => <div style={{ textAlign: "center" }}>Project Name</div>,
            Footer: "",
            accessor: (originalRow, index) => originalRow?.cprojectName,
            Cell: ({ cell: { value } }) => (<div style={{ textAlign: "left" }}>{value}</div>),
        },
        {
            id: "C Project Cost",
            width: "10%",
            Header: () => <div style={{ textAlign: "center" }}>Project Cost</div>,
            Footer: "",
            accessor: (originalRow, index) => originalRow?.ccost,
            Cell: ({ cell: { value } }) => (<div style={{ textAlign: "center" }}>{value}</div>),
        },

    ]

    useEffect(() => {
        getData();
    }, [])

    return (
        <>
            {
                isModal ? <>

                </> : <>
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

            <Container className={isModal ? "" : "outer-page-content-container-big-large "}>
                {
                    isModal ? <>

                    </> : <>

                        <StickyRowTopStrip />
                    </>
                }

                {/* <Row>
                    <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                        <div className='daitable'>

                            <Table className="table table-striped table-bordered table-hover" size="xl" >
                                <thead>
                                    <tr>
                                        {
                                            tableHeaders.map(x => <>
                                                <th className='p-3'>{x}</th>
                                            </>)
                                        }
                                    </tr>
                                </thead>
                                <tbody style={{ overflowX: 'scroll' }}>
                                    <tr>
                                        {
                                            data.map(x => <>
                                                {
                                                    tableKeys.map(y => <>
                                                        <td>{x[y]}</td>
                                                    </>)
                                                }
                                            </>)
                                        }
                                    </tr>
                                </tbody>
                            </Table>
                        </div>
                    </Col>
                </Row> */}

                <Row className="mt-2 position-relative" style={{ top: '-10px' }}>
                    <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12} className='daitable'>
                        <REGTable
                            columns={columns || []}
                            data={data}
                        />
                    </Col>
                </Row>


            </Container >

        </>)

}
export default ItemNineReport;
