import React, { useEffect, useState } from 'react';
import masterService from '../CommonServices/masterService';
import { Button, Col, Container, Modal, Row, Table } from "react-bootstrap";
import FormHeader from '../../Components/Header/FormHeader';
import StickyRowTopStrip from '../../Components/utils/StickyRowTopStrip';
import NewVisionMst from '../MasterServices/NewVisionMst';
import SchemeMasterSimple from '../MasterServices/SchemeMasterSimple';
import EarlierProgramsMaster from '../MasterServices/EarlierProgramsMaster';
import WhitePapersMst from '../MasterServices/WhitePapersMst';
import ItemFivePostsVisitsOfHcm from '../MasterServices/ItemFivePostsVisitsOfHcm';
import ItemSixBileteralIssuesMaster from '../MasterServices/ItemSixBileteralIssuesMaster';
import ItemSevenEducatInstitMaster from '../MasterServices/ItemSevenEducatInstitMaster';
import Item8iService from '../MasterServices/Item8iService';
// import Item8iiService from '../MasterServices/Item8iiService';
import Item12Service from '../MasterServices/Item12Service';
import ItemNineMst from '../MasterServices/ItemNineMst';
import ItemTenMstServiceScreen from '../MasterServices/ItemTenMstServiceScreen';
import moment from 'moment';
import Item8iiService from '../MasterServices/Item8iiService';

const AllItemEditHistory = ({ isModal }) => {

    const [data, setData] = useState([]);
    const [itemDesc, setItemDesc] = useState([]);
    const [modalTitle, setModalTitle] = useState('')
    const [itemIdForModal, setItemIdForModal] = useState("1")
    const [showItemModal, setShowItemModal] = useState(false)
    const [historyDeptCode, setHistoryDeptCode] = useState(0)


    const getData = () => {
        console.log('xyz', fromDate);
        console.log('xyz', toDate);
        masterService.getAllItemChangeHistory(fromDate, toDate).then((res) => {
            setCurrentPageFromDate(fromDate)
            setCurrentPageToDate(toDate)
            transformData(res.data)
        })
    }

    const transformData = (data) => {
        var itemDesc = []
        data.map(x => {
            const element = x?.itemDesc
            if (!itemDesc.includes(element)) {
                itemDesc.push(element)
            }
        })
        var tempRes = []
        itemDesc.forEach(x => {
            tempRes[x] = data.filter(y => y?.itemDesc == x)
        })
        setItemDesc(itemDesc)
        setData(tempRes)
    }

    useEffect(() => {
        getData()
    }, [])
    const openModal = (element, deptCode) => {
        // console.log('xyz', element);
        setModalTitle(element?.item + ' - ' + element?.itemDesc + ' - Change Log')
        setHistoryDeptCode(deptCode)
        setShowItemModal(true)
        setItemIdForModal(element?.item)
    }

    const [fromDate, setFromDate] = useState(moment(new Date()).tz("Asia/Kolkata").format("yyyy-MM-DD"));
    const [toDate, setToDate] = useState(moment(new Date()).tz("Asia/Kolkata").format("yyyy-MM-DD"));
    const [currentPageFromDate, setCurrentPageFromDate] = useState(moment(new Date()).tz("Asia/Kolkata").format("yyyy-MM-DD"));
    const [currentPageToDate, setCurrentPageToDate] = useState(moment(new Date()).tz("Asia/Kolkata").format("yyyy-MM-DD"));
    return (<>
        {
            isModal ? <></> : <>

                <FormHeader />
                <Container fluid className='outer-page-content-container-big-large-withoutstyle'>
                    <Row className='mb-4'>
                        <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12} className="page-titlespacing mb-0 ">
                            {/* <div className="inner-herbpage-service-title-menu m-0">
                                <h1 className=''> </h1>
                            </div> */}
                        </Col>
                    </Row>
                </Container>
            </>
        }

        <Container className={isModal ? "" : "outer-page-content-container-big-large"}>
            {isModal ? <></> : <StickyRowTopStrip
                title={"Update Log Report"}
            />}

            <Row className='d-flex align-items-center justify-content-center mb-4'>
                <Col xs={5} sm={5} md={5} lg={5} xl={5} xxl={5}>
                    <label className='fw-6' htmlFor="fromDate">From Date :</label>
                    <input
                        name="fromDate"
                        type="date"
                        value={fromDate}
                        className="form-control"
                        max={moment(new Date()).tz("Asia/Kolkata").format("yyyy-MM-DD")}
                        onChange={(e) => {
                            setFromDate(e.target.value)
                        }}
                    />
                </Col>
                <Col xs={5} sm={5} md={5} lg={5} xl={5} xxl={5}>
                    <label className='fw-6' htmlFor="toDate">To Date :</label>
                    <input
                        name="toDate"
                        type="date"
                        value={toDate}
                        className="form-control"
                        max={moment(new Date()).tz("Asia/Kolkata").format("yyyy-MM-DD")}
                        onChange={(e) => {
                            setToDate(e.target.value)
                        }}
                    />
                </Col>
                <Col xs={2} sm={2} md={2} lg={2} xl={2} xxl={2} className='d-flex align-items-center justify-content-start'>
                    <Button variant="primary" size="sm" style={{ marginTop: '0px' }} onClick={() => getData()}>Get</Button>
                </Col>
            </Row>

            <Row>
                {
                    itemDesc.length == 0 ? <>
                        <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                            <h1
                                className='text-danger p-5'
                                style={{ textAlign: "center" }
                                }>No Data Found</h1>
                        </Col>
                    </> : <>
                        <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                            <div className='daitable'>
                                <Table className="table table-bordered table-hover" size="xl" >
                                    <thead>
                                        <tr>
                                            <th style={{ textAlign: 'center', width: "5%" }}>Sl. No.</th>
                                            <th style={{ textAlign: 'center', width: "85%" }}>Department</th>
                                            <th style={{ textAlign: 'center', width: "10%" }}>Update Count</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {
                                            itemDesc.map(x => <>
                                                <tr>
                                                    <td style={{ backgroundColor: "rgb(185, 185, 189)", fontWeight: "bold", textAlign: "left" }} colSpan={2}> {data[x][0]?.item + " - " + x} </td>
                                                    <td style={{ backgroundColor: "rgb(185, 185, 189)", textAlign: "center" }}>
                                                        <button
                                                            className='hover-color'
                                                            type="button"
                                                            style={{ border: "none", backgroundColor: "transparent" }}
                                                            onClick={() => {
                                                                openModal(data[x][0], 0)
                                                            }}
                                                        >
                                                            {data[x].map(x => (parseInt(x?.noOfUpdated))).reduce((a, b) => a + b, 0)}
                                                        </button>

                                                    </td>
                                                </tr>
                                                {
                                                    data[x].map((y, id) => <>
                                                        <tr>
                                                            <td style={{ textAlign: 'center' }}>{id + 1}</td>
                                                            <td style={{ textAlign: 'left' }}>{y?.deptName}</td>
                                                            <td style={{ textAlign: 'center' }}>
                                                                <button
                                                                    className='hover-color'
                                                                    type="button"
                                                                    style={{ border: "none", backgroundColor: "transparent" }}
                                                                    onClick={() => {
                                                                        openModal(y, y?.deptId)
                                                                    }}
                                                                >
                                                                    {y?.noOfUpdated}
                                                                </button>
                                                            </td>
                                                        </tr>
                                                    </>)
                                                }
                                            </>)
                                        }
                                    </tbody>
                                </Table>
                            </div>
                        </Col>
                    </>
                }
            </Row>



            <AllItemModal
                show={showItemModal}
                setShow={setShowItemModal}
                modalTitle={modalTitle}
                itemId={itemIdForModal}
                historyDeptCode={historyDeptCode}
                fromDate={currentPageFromDate}
                toDate={currentPageToDate}
            />

        </Container>
    </>)

}
export default AllItemEditHistory;

const AllItemModal = ({ show, setShow, modalTitle, itemId, historyDeptCode, fromDate, toDate }) => {

    const getItemHistoryComponent = (itemId) => {
        let component = <></>;
        switch (itemId) {
            case "1":
                component = <NewVisionMst historyDeptCode={historyDeptCode} fromDate={fromDate} toDate={toDate} isHistoryModal={true} />;
                break;
            case "2A":
            case "2B":
            case "2C":
                component = <SchemeMasterSimple historyDeptCode={historyDeptCode} historyItemId={itemId} fromDate={fromDate} toDate={toDate} isHistoryModal={true} />;
                break;
            case "3":
                component = <EarlierProgramsMaster historyDeptCode={historyDeptCode} fromDate={fromDate} toDate={toDate} isHistoryModal={true} />;
                break;
            case "4":
                component = <WhitePapersMst historyDeptCode={historyDeptCode} fromDate={fromDate} toDate={toDate} isHistoryModal={true} />;
                break;
            case "5":
                component = <ItemFivePostsVisitsOfHcm historyDeptCode={historyDeptCode} fromDate={fromDate} toDate={toDate} isHistoryModal={true} />;
                break;
            case "6A":
            case "6B":
                component = <ItemSixBileteralIssuesMaster code={itemId} heading={"TEST"} isNotModal={true} historyItemId={itemId} historyDeptCode={historyDeptCode} fromDate={fromDate} toDate={toDate} isHistoryModal={true} />;
                break;
            case "7A":
            case "7B":
                component = <ItemSevenEducatInstitMaster code={itemId} heading={"TEST"} isNotModal={true} historyItemId={itemId} historyDeptCode={historyDeptCode} fromDate={fromDate} toDate={toDate} isHistoryModal={true} />;
                break;
            case "8(i)":
                component = <Item8iService isModal={true} historyDeptCode={historyDeptCode} fromDate={fromDate} toDate={toDate} isHistoryModal={true} />;
                break;
            case "8(ii).a":
            case "8(ii).b":
            case "8(ii).c":
                component = <Item8iiService isModal={true} isHistoryModal={true} />;
                break;
            case "9":
                component = <ItemNineMst historyDeptCode={historyDeptCode} fromDate={fromDate} toDate={toDate} isHistoryModal={true} />;
                break;
            case "10A":
            case "10B":
            case "10C":
            case "10D":
                component = <ItemTenMstServiceScreen historyItemId={itemId} isModal={true} historyDeptCode={historyDeptCode} fromDate={fromDate} toDate={toDate} isHistoryModal={true} />;
                break;
            case "12A":
            case "12B":
                component = <Item12Service historyItemId={itemId} isModal={true} historyDeptCode={historyDeptCode} fromDate={fromDate} toDate={toDate} isHistoryModal={true} />;
                break;
            default:
                component = <></>;
        }

        return component
    }
    return (
        <>
            <Modal
                size="xl"
                aria-labelledby="contained-modal-title-vcenter"
                centered
                show={show}
            >
                <Modal.Header>
                    <Col xs={12} sm={12} md={11} lg={11}
                        xl={11} xxl={11}>
                        <Modal.Title>
                            {modalTitle || "Document"}
                        </Modal.Title>
                    </Col>
                    <Col xs={12} sm={12} md={1} lg={1}
                        xl={1} xxl={1} className='text-end'>
                        <Button
                            type="button"
                            variant="danger"
                            onClick={() => {
                                setShow(false);
                            }}
                        >
                            {/* Close */}
                            Close
                        </Button>
                    </Col>
                </Modal.Header>
                <Modal.Body>
                    {/* <div style={{ height: "85vh", width: "90vw", overflow: "scroll" }}> */}
                    {
                        getItemHistoryComponent(itemId)
                    }
                    {/* </div> */}
                </Modal.Body>
            </Modal>

        </>
    )
}
