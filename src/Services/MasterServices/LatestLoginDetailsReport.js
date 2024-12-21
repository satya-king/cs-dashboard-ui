import React, { useEffect, useState } from "react";
import FormHeader from "../../Components/Header/FormHeader";
import { Col, Container, Form, Row, Table } from "react-bootstrap";
import REGTable from "../Tables/RegularTable";
import { Header } from "glamorous";
import masterService from "../CommonServices/masterService";
import StickyRowTopStrip from "../../Components/utils/StickyRowTopStrip";

const LatestLoginDetailsReport = () => {
    const [mainData, setMainData] = useState([])
    const [loginDetailsData, setLoginDetailsData] = useState([])
    const [roleId, setRoleId] = useState(5)

    useEffect(() => {
        masterService.getLatestLoginDetailsReport().then(response => {
            setMainData(response?.data)
            filterData(5, response?.data)
        })
    }, [])

    const filterData = (role, data) => {
        setLoginDetailsData(data.filter(x => x?.roleId == role))
    }

    const columns = [
        {
            Header: 'S.No',
            accessor: (originalRow, index) => index + 1,
            width: '5%',
            Cell: ({ cell: { value } }) => (<div className='' style={{ textAlign: 'center' }}>{value}</div>),
        },
        {
            Header: 'User Name',
            accessor: (originalRow, index) => originalRow?.userName,
            width: '10%',
            Cell: ({ cell: { value } }) => (<div className='' style={{ textAlign: 'center' }}>{value}</div>),
        },
        {
            Header: 'Department / Officer Name ',
            accessor: (originalRow, index) => originalRow?.departmentOrOfficer,
            width: '70%',
            Cell: ({ cell: { value } }) => (<div className=''>{value}</div>),
        },
        {
            Header: 'Latest Logged On',
            accessor: (originalRow, index) => originalRow?.loggedOn,
            width: '15%',
            Cell: ({ cell: { value } }) => (<div className=''>{value}</div>),
            sortType: (rowA, rowB, columnId) => {
                const dateA = new Date(rowA.values[columnId]);
                const dateB = new Date(rowB.values[columnId]);
                return dateA - dateB;
            },
        },
    ]
    return (
        <>
            <FormHeader />
            <Container fluid className='outer-page-content-container-big-large-withoutstyle'>
                <Row
                    className='mb-4'>
                    <Col xs={12} sm={12} md={12}
                        lg={12} xl={12}
                        xxl={12} className="page-titlespacing mb-0 ">
                        {/* <div className="inner-herbpage-service-title-menu m-0">
                            <h1>Latest LoggedIn Details </h1>
                        </div> */}
                    </Col>
                </Row>
            </Container>
            <Container fluid className='outer-page-content-container-big-large'>
                <StickyRowTopStrip title={"Latest Logged In Details"} />
                <Row>

                    <Row className='m-3'>
                        <Col xs={12} sm={12} md={8} lg={8} xl={8} xxl={8}>
                        </Col>
                        <Col xs={12} sm={12} md={4} lg={4} xl={4} xxl={4}>
                            <label htmlFor='roleId'><b>User Type</b><span className='text-danger'>*</span></label>
                            <Form.Select
                                name='roleId'
                                value={roleId}
                                onChange={(e) => {
                                    setRoleId(e.target.value)
                                    filterData(e.target.value, mainData)
                                }}
                                className='form-control'>
                                <option value='3'>Nodal Officer</option>
                                <option value='5'>Department Officer</option>
                            </Form.Select>
                        </Col>
                    </Row>

                    <REGTable
                        data={loginDetailsData}
                        columns={columns}
                    />


                </Row>
            </Container >
        </>
    )
}
export default LatestLoginDetailsReport;