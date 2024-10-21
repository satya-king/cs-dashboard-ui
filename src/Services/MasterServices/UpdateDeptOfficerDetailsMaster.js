import { Tooltip } from 'antd';
import React, { useEffect, useState } from 'react';
import { Button, Col, Container, Row } from 'react-bootstrap';
import FormHeader from '../../Components/Header/FormHeader';
import StickyRowTopStrip from '../../Components/utils/StickyRowTopStrip';
import { EDIT_ICON } from '../../Services/CommonServices/commonFunctions';
import masterService from '../../Services/CommonServices/masterService';
import REGTable from '../Tables/RegularTable';
import UpdateDeptOfficerDetailsModal from './UpdateDeptOfficerDetailsModal';
import { FiFilter } from 'react-icons/fi';


function UpdateDeptOfficerDetailsMaster() {

    const columns = [
        {
            Header: "Sl. No",
            Footer: '',
            accessor: (originalRow, index) => index + 1,
            Cell: ({ cell: { value } }) => (< div style={{ textAlign: "center" }}>{value}</div>)
        },

        {
            Header: "Department",
            Footer: '',
            accessor: (originalRow, index) => originalRow?.deptCode + "-" + originalRow?.descriptionLong,
            Cell: ({ cell: { value } }) => (< div style={{ textAlign: "left" }}>{value}</div>)
        },
        {
            Header: "Office Type",
            Footer: '',
            accessor: (originalRow, index) => originalRow?.officeType,
            Cell: ({ cell: { value } }) => (< div style={{ textAlign: "left" }}>{value}</div>)
        },
        {
            Header: "Officer Name",
            Footer: '',
            accessor: (originalRow, index) => originalRow?.psName,
            Cell: ({ cell: { value } }) => (< div style={{ textAlign: "left" }}>{value || '-'}</div>)
        },

        {
            Header: "Officer Mobile",
            Footer: '',
            accessor: (originalRow, index) => originalRow?.psMobile,
            Cell: ({ cell: { value } }) => (< div style={{ textAlign: "center" }}>{value || '-'}</div>)
        },
        {
            Header: "Actions",
            Footer: '',
            accessor: (originalRow, index) => originalRow,
            Cell: ({ cell: { value } }) => (
                < div style={{ textAlign: "center" }}>
                    <Tooltip title={`Update`}>
                        <Button size="sm" onClick={e => {
                            console.log(value);
                            setCurrentUser(value);
                            setShowModal(true);
                        }}
                            style={{ backgroundColor: "#4DB848", borderColor: "#4DB848" }}
                        >

                            <EDIT_ICON />
                        </Button>
                    </Tooltip>
                    &nbsp;&nbsp;&nbsp;
                </div>
            )
        },
    ]



    const [showModal, setShowModal] = useState(false);
    const [currentUser, setCurrentUser] = useState({});
    const [deptOfficerListData, setDeptOfficerListData] = useState([]);
    const [filteredDeptOfficerListData, setFilteredDeptOfficerListData] = useState([]);
    const [officerTypeData, setOfficeType] = useState([]);
    const [filterList, setFilterList] = useState({});

    const getDeptListMaster = () => {
        masterService.getDeptListByDeptHierarchy()
            .then(res => {
                console.log(res?.data);
                setDeptOfficerListData(res?.data);
                setFilteredDeptOfficerListData(res?.data); 
            });
    };
    const officeTypeFunction = (value) => {
        if (value == 'All') {
            // let filterOfficeTypeData = deptOfficerListData?.filter(it => (it?.officeType == "HOD") && (it?.officeType == "SECRETARIAT"))
            setFilteredDeptOfficerListData(deptOfficerListData);
        } else {
            let filterOfficeTypeData = deptOfficerListData?.filter(it => it?.officeType == value)
            setFilteredDeptOfficerListData(filterOfficeTypeData)
            // setDeptOfficerListData(filterOfficeTypeData)
            // setFilterList(filterOfficeTypeData);
        }


    }

    useEffect(() => {
        getDeptListMaster();
    }, [])

    return (
        <>
            <div>
                <FormHeader formHeading=""></FormHeader>
                <Container className='outer-page-content-container-big-large-withoutstyle'>
                    <Row className='mb-4'>
                        <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12} className="page-titlespacing mb-0 ">
                            <div className="inner-herbpage-service-title-menu m-0">
                                <h1 className=''>Update Department Officer Details </h1>
                            </div>
                        </Col>
                    </Row>
                </Container>

                <Container className='outer-page-content-container-big-large'>
                    <StickyRowTopStrip />
                    <Row className='m-1 mb-3 mt-4' >
                        <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12} className='d-flex justify-content-end' >
                            <b>
                                <FiFilter size={18} />&nbsp;&nbsp;Office Type:
                            </b>
                            <div className='mx-2'>
                                <select className={"form-control"} value={officerTypeData}
                                    onChange={
                                        (e) => {
                                            setOfficeType(e?.target?.value)
                                            officeTypeFunction(e?.target?.value)
                                        }
                                    }>

                                    <option value="All">All</option>
                                    <option value="HOD">HOD</option>
                                    <option value="SECRETARIAT">SECRETARIAT</option>

                                </select>
                            </div>
                        </Col>


                    </Row>
                    <REGTable
                        columns={columns}
                        data={filteredDeptOfficerListData}
                        pagination={true}
                        paginationPerPage="10"
                        persistTableHead={true}
                    />
                </Container>
            </div>


            <UpdateDeptOfficerDetailsModal showModal={showModal} setShowModal={setShowModal} getOfficerListMaster={getDeptListMaster} currentUser={currentUser} />

        </>
    );
}


export default UpdateDeptOfficerDetailsMaster;