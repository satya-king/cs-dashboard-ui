import React from 'react'
import * as HERBUI from "react-bootstrap"
import { Card, Col, Row ,Table} from 'react-bootstrap'
import ProgressBar from 'react-bootstrap/ProgressBar'
import { GoInfo } from 'react-icons/go'
import { useHistory, useLocation } from 'react-router-dom'

const VisionView = ({ visionViewData }, props) => {
    const history = useHistory();
    const location = useLocation()

    return (
        <>

            <Row className="mb-3">
                <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                    <Card className="L_card">
                        <Card.Header className='lab ' >Vision Document and GSDP Sensitization</Card.Header>

                        <Card.Body className="c_body">
                            <Row className="mx-2 mb-3">
                                <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                                    <Table className="table table-striped table-bordered table-hover">
                                        <thead>
                                            <tr>

                                                <th>S.No  </th>
                                                <th>Description</th>
                                                <th> Description status (Yes/No)</th>
                                                <th>If Yes, Annex the Remarks</th>

                                            </tr>
                                        </thead>
                                        <tbody>
                                            {visionViewData?.map((item, i) =>
                                                <tr key={i} className='bg-warning fontWeightBold'  >
                                                    <td style={{ textAlign: 'center' }} >{i + 1}</td>
                                                    <td style={{ textAlign: 'center' }}  >{item?.description}</td>
                                                    <td style={{ textAlign: 'center' }}  >{item?.descriptionStatus}</td>
                                                    <td style={{ textAlign: 'center' }}  >{item?.annexRemarks}</td>
                                                </tr>
                                            )}
                                        </tbody>

                                    </Table>
                                </Col>
                            </Row>

                        </Card.Body>
                    </Card>
                </Col>
            </Row >

        </>
    )
}
export default VisionView

