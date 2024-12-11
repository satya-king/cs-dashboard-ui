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

    const [queryString, setQueryString] = useState(`
        select  'D' as heading_type, field_id::text as field_id, field_name as field_name from mst_item_10_fields mif 
        union
        (select  'H' as heading_type, 'Field ID' as field_id, 'Field Name' as field_name_h from mst_item_10_fields mif limit 1)
        --union
        --(select  'T' as heading_type, 'Di4' as field_id, 'D' as field_name_h from mst_item_10_fields mif limit 1)
        order by 1 desc
        `)
    const [tableData, setTableData] = useState([])
    const [columns, setColumns] = useState([])
    const [initVals, setInitVals] = useState({})
    const [editClick, setEditClick] = useState({})
    const [getUrl, setGetUrl] = useState("executeQueryAndTypes")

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
            var queryData = res.data.queryData
            var typeData = res.data.typeData
            makeColumns(Object.keys(queryData[0]))
            makeInitValues(Object.keys(queryData[0]))
            makeOnEditClick(Object.keys(queryData[0]))
            getTypes(Object.keys(queryData[0]))
            setTableData(Object.values(queryData))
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
                {/* <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                    <table className="table table-striped table-bordered table-hover" size="xl" >
                        <thead>
                            <tr>
                                <th style={{ textAlign: 'center' }}>Sl.No.  <p className='p-0 m-0'></p></th>
                                <th style={{ textAlign: 'left' }}>Columns Name  <p className='p-0 m-0'></p></th>
                                <th style={{ textAlign: 'left' }}>File Description  <p className='p-0 m-0'></p></th>
                            </tr>
                        </thead>
                        <tbody style={{ overflowX: 'scroll' }}>


                        </tbody>
                    </table>
                </Col> */}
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

