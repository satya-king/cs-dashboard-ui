import React, { useEffect, useState } from "react";
import { Row } from "react-bootstrap";
import * as HERBUI from 'react-bootstrap'
import { Container, Col, Button, InputGroup, Form } from 'react-bootstrap'
import FormHeader from "../../Header/FormHeader";
import StickyRowTopStrip from "../StickyRowTopStrip";
import { API_URL } from "../../../Services/CommonServices/ConfigService";
import axiosLoaderServices from "../../../Services/CommonServices/axiosLoaderServices";
import REGTable from "../../../Services/Tables/RegularTable";

const QueryExecution = (props) => {

    const [queryString, setQueryString] = useState(`select
item_name,
summery_file,
details_file
from mst_items order by item_id, item_name, item_sl_no;`)
    const [tableData, setTableData] = useState([])
    const [columns, setColumns] = useState([])
    const [initVals, setInitVals] = useState({})
    const [editClick, setEditClick] = useState({})
    const [getUrl, setGetUrl] = useState("executeQuery")

    function snakeToCamel(str) {
        return str.replace(/_([a-z])/g, (match, letter) => letter.toUpperCase());
    }

    const makeColumns = (headers) => {
        const columnsZZ = []
        headers?.forEach((item, i) => {
            columnsZZ.push({
                Header: item,
                accessor: item
            })
        })
        setColumns(columnsZZ)
    }

    const makeInitValues = (headers) => {
        const columnsZZ = {}
        headers?.forEach((item, i) => {
            columnsZZ[snakeToCamel(item)] = '';
        })
        setInitVals(columnsZZ)
    }
    const makeOnEditClick = (headers) => {
        const columnsZZ = {}
        headers?.forEach((item, i) => {
            columnsZZ[snakeToCamel(item)] = 'originalRow?.' + item;
        })
        setEditClick(columnsZZ)
    }

    const getTypes = (headers) => {
        var types = {}
        headers.map(x => {
            types[x] = (typeof x)
        })
        console.log('xyz', types);
    }

    const runQuery = (query) => {
        const EXECUTE_QUERY = API_URL + "/" + getUrl
        var formData = {
            query: query,
            type: "",
            password: "",
        }
        axiosLoaderServices.post(EXECUTE_QUERY, formData).then(res => {
            console.log('xyz', res.data);
            makeColumns(Object.keys(res?.data[0]))
            makeInitValues(Object.keys(res?.data[0]))
            makeOnEditClick(Object.keys(res?.data[0]))
            getTypes(Object.keys(res?.data[0]))
            setTableData(Object.values(res?.data))
        })
    }


    return (<>

        <FormHeader />
        <Container fluid className='outer-page-content-container-big-large-withoutstyle'>
            <Row className='mb-4'>
                <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12} className="page-titlespacing mb-0 ">
                </Col>
            </Row>
        </Container>

        <Container fluid className='outer-page-content-container-big-large'>
            <StickyRowTopStrip title={"Query Executor"} />

            <Row>
                <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                    <span> <b> Enter Query : </b></span>
                    <Form.Control
                        as="textarea"
                        rows={10}
                        className="form-control"
                        value={queryString}
                        onChange={(e) => {
                            setQueryString(e.target.value)
                        }}
                    />
                </Col>
                <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12} className="d-flex justify-content-end">
                    <Button
                        onClick={() => {
                            runQuery(queryString)
                        }}>
                        Run
                    </Button>
                </Col>
            </Row>

            <Row>
                <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>

                    {/* <Form.Control
                        type="text"
                        value={getUrl}
                        className="form-control"
                        onChange={(e) => {
                            setGetUrl((e.target.value));
                        }}
                    /> */}
                    <h4 className="mt-4"> &nbsp; Columns </h4>
                    <Form.Control
                        as="textarea"
                        rows={3}
                        value={JSON.stringify(columns)}
                        className="form-control"
                        onChange={(e) => {
                            setColumns(JSON.parse(e.target.value));
                        }}
                    />

                    <h4 className="mt-4"> &nbsp; On Add Click / Init Values </h4>
                    <Form.Control
                        as="textarea"
                        rows={3}
                        value={JSON.stringify(initVals)}
                        className="form-control"
                        onChange={(e) => {
                            setInitVals(JSON.parse(e.target.value));
                        }}
                    />

                    <h4 className="mt-4"> &nbsp; On Edit Click </h4>
                    <Form.Control
                        as="textarea"
                        rows={3}
                        value={JSON.stringify(editClick)}
                        className="form-control"
                        onChange={(e) => {
                            setEditClick(JSON.parse(e.target.value));
                        }}
                    />

                    {/* <span>
                        {
                            JSON.stringify(columns)
                        }
                    </span> */}
                </Col>
            </Row>

            <div
                style={{
                    overflowX: 'scroll',
                    maxWidth: "92vw"
                }}
            >
                <REGTable
                    columns={columns}
                    data={tableData}
                    pagination={true}
                    paginationPerPage="10"
                    persistTableHead={true}
                />
            </div>
        </Container>
    </>)
}
export default QueryExecution;

