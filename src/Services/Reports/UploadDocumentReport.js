import React, { useEffect, useRef, useState } from 'react';
import { Button, Col, Container, Modal, Row, Form } from "react-bootstrap";
import FormHeader from '../../Components/Header/FormHeader';
import StickyRowTopStrip from '../../Components/utils/StickyRowTopStrip';
import masterService from '../CommonServices/masterService';
import REGTable from '../Tables/RegularTable';
import { Button as ButtonAntD, Drawer, Popover, Tooltip } from 'antd';
import { getAttachmentsData,VIEW_ICON } from '../CommonServices/commonFunctions';


const UploadDocumentReport = () => {

    const [uploadFileData, setUploadFileData] = useState([]);

    useEffect(() => {
        getUploadFileData()
    }, [])


    const getUploadFileData = () => {
        masterService.getUploadFileData().then(res => {
            setUploadFileData(res?.data)
        })
    }



    const columns = [
        {
            Header: 'Sl.No',
            accessor: (originalRow, i) => <>{i + 1}</>,
            Cell: ({ cell: { value } }) => (<div>
                <span style={{ testAlign: "center" }}>
                    {value}
                </span>
            </div>),
        },
        {
            Header: 'Item',
            accessor: (originalRow, index) => originalRow?.itemId + "-"  + originalRow?.itemName,
            Cell: ({ cell: { value } }) => (<div className=''>
                {value}
            </div>),
        },
        {
            Header: 'Remarks',
            accessor: (originalRow, index) => originalRow?.remarks,
            Cell: ({ cell: { value } }) => (<div className=''>
                {value}
            </div>),
        },
        {
            Header: 'File View',
            accessor: (originalRow) => originalRow,
            Cell: ({ cell: { value } }) => (< div style={{ textAlign: "center" }}>
                <VIEW_ICON size='20' className="text-primary" onClick={() => getAttachmentsData(value?.filePath)}/>
            </div>),
        },

    ]



    return (
        <>
            <FormHeader formHeading="" className=""></FormHeader>
            <Container className='outer-page-content-container-big-large-withoutstyle'>
                <Row className='mb-4'>
                    <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12} className="page-titlespacing mb-0 ">
                        <div className="inner-herbpage-service-title-menu m-0">
                            <h1 className=''>Upload Document Report </h1>
                        </div>
                    </Col>
                </Row>
            </Container>
            <Container className="outer-page-content-container-big-large ">
                <StickyRowTopStrip />



                {uploadFileData?.length > 0 &&
                    <Row className="mt-2">
                        <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                            <REGTable
                                columns={columns}
                                data={uploadFileData}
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
export default UploadDocumentReport;



