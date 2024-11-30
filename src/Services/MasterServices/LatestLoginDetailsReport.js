import React, { useEffect, useState } from "react";
import FormHeader from "../../Components/Header/FormHeader";
import { Col, Container, Row, Table } from "react-bootstrap";
import REGTable from "../Tables/RegularTable";
import { Header } from "glamorous";
import masterService from "../CommonServices/masterService";

const LatestLoginDetailsReport = () => {
    const [loginDetailsData, setLoginDetailsData] = useState([])

    useEffect(() => {
        masterService.getLatestLoginDetailsReport().then(response => {
            setLoginDetailsData(response?.data);
        })
    }, [])
    return (
        <>
            <FormHeader />
            <Container fluid className='outer-page-content-container-big-large-withoutstyle'>
                <Row
                    className='mb-4'>
                    <Col xs={12} sm={12} md={12}
                        lg={12} xl={12}
                        xxl={12} className="page-titlespacing mb-0 ">
                        <div className="inner-herbpage-service-title-menu m-0">
                            <h1>Latest LoggedIn Details </h1>
                        </div>
                    </Col>
                </Row>
                <Row>
                  
                 <div className='notes-scroll daitable'>
                    < Table className="table table-striped table-bordered table-hover ">
                        <thead>
                            <tr>
                                <th style={{width:"100px"}}>S.No</th>
                                <th style={{width:"260px"}}>User Name</th>
                                <th style={{width:"450px"}}>Department </th>
                                <th style={{width:"200px"}}>Latest Logged On</th>
                            </tr>
                        </thead>
                        <tbody>
                            {loginDetailsData?.map((item, i) => (

                                <tr key={i}>
                                     <td style={{ textAlign: 'center', width: '7%' }}>{i+1}</td>
                                    <td style={{ textAlign: 'left', width: '7%' }}>{item?.userName}</td>
                                    <td style={{ textAlign: 'left', width: '50%' }}>{item?.departmentOrOfficer}</td>
                                    <td style={{ textAlign: 'center' }}>{item?.loggedOn}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </Table>
                    </div>
                  
              
                </Row>
            </Container>
        </>
    )
}
export default LatestLoginDetailsReport;