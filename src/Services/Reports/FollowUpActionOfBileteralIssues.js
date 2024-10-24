import React, { useEffect, useRef, useState } from 'react';
import { Button, Col, Container, Modal, Row, Form } from "react-bootstrap";
import FormHeader from '../../Components/Header/FormHeader';
import StickyRowTopStrip from '../../Components/utils/StickyRowTopStrip';
import masterService from '../CommonServices/masterService';
import REGTable from '../Tables/RegularTable';
import { Button as ButtonAntD, Drawer, Popover, Tooltip } from 'antd';
import { getAttachmentsData,VIEW_ICON } from '../CommonServices/commonFunctions';


const FollowUpActionOfBileteralIssues = () => {

    const [bileteralIssuesList, setBileteralIssuesList] = useState([]);

    useEffect(() => {
        getBileteralIssuesList()
    }, [])


    const getBileteralIssuesList = () => {
        masterService.getBileteralIssuesList().then(res => {
            setBileteralIssuesList(res?.data)
        })
    }



    const columns = [
        {
            Header: 'S.No',
            accessor: (originalRow, i) => <>{i + 1}</>,
            Cell: ({ cell: { value } }) => (<div>
                <span style={{ testAlign: "center" }}>
                    {value}
                </span>
            </div>),
        },
        {
            id: "Dept",
            Header: () => <div style={{ textAlign: "center" }}>Dept</div>,
            Footer: '',
            accessor: (originalRow, index) => originalRow?.deptName,
            Cell: ({ cell: { value } }) => (< div style={{ textAlign: "center" }}>{value}</div>)
        },
        {
            id: "Issue",
            Header: () => <div style={{ textAlign: "left" }}>Issue</div>,
            Footer: '',
            accessor: (originalRow, index) => originalRow?.issue,
            Cell: ({ cell: { value } }) => (< div style={{ textAlign: "left" }}>{value}</div>)
        },
        {
            id: "Summary",
            Header: () => <div style={{ textAlign: "left" }}>Summary</div>,
            Footer: '',
            accessor: (originalRow, index) => originalRow?.summary,
            Cell: ({ cell: { value } }) => (< div style={{ textAlign: "left" }}>{value}</div>)
        },
        {
            id: "Next Steps",
            Header: () => <div style={{ textAlign: "left" }}>Next Steps</div>,
            Footer: '',
            accessor: (originalRow, index) => originalRow?.nextSteps,
            Cell: ({ cell: { value } }) => (< div style={{ textAlign: "left" }}>{value}</div>)
        },
       
     ,
      
    ]



    return (
        <>
            <FormHeader formHeading="" className=""></FormHeader>
            <Container fluid className='outer-page-content-container-big-large-withoutstyle'>
                <Row className='mb-4'>
                    <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12} className="page-titlespacing mb-0 ">
                        <div className="inner-herbpage-service-title-menu m-0">
                            <h1 className=''>Follow-up action on Bilateral Issues with Telangana  </h1>
                        </div>
                    </Col>
                </Row>
            </Container>
            <Container className="outer-page-content-container-big-large ">
                <StickyRowTopStrip />

                {bileteralIssuesList?.length > 0 &&
                    <Row className="mt-2">
                        <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                            <REGTable
                                columns={columns}
                                data={bileteralIssuesList}
                                pagination={true}
                                paginationPerPage="10"
                                persistTableHead={true}
                            />
                        </Col>
                    </Row>
                }




            </Container >

        </>
    )

}
export default FollowUpActionOfBileteralIssues;



