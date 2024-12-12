import React, { useEffect, useState } from 'react';
import masterService from '../CommonServices/masterService';
import { Button, Col, Container, Modal, Row, Table } from "react-bootstrap";
import FormHeader from '../../Components/Header/FormHeader';
import StickyRowTopStrip from '../../Components/utils/StickyRowTopStrip';
import REGTable from '../Tables/RegularTable';
import NewVisionMst from '../MasterServices/NewVisionMst';
import SchemeMasterSimple from '../MasterServices/SchemeMasterSimple';
import EarlierProgramsMaster from '../MasterServices/EarlierProgramsMaster';
import WhitePapersMst from '../MasterServices/WhitePapersMst';
import ItemFivePostsVisitsOfHcm from '../MasterServices/ItemFivePostsVisitsOfHcm';
import ItemSixBileteralIssuesMaster from '../MasterServices/ItemSixBileteralIssuesMaster';
import ItemSevenEducatInstitMaster from '../MasterServices/ItemSevenEducatInstitMaster';
import Item8iService from '../MasterServices/Item8iService';
import Item8iiService from '../MasterServices/Item8iiService';
import Item12Service from '../MasterServices/Item12Service';
import ItemNineMst from '../MasterServices/ItemNineMst';
import ItemTenMstServiceScreen from '../MasterServices/ItemTenMstServiceScreen';

const AllItemEditHistory = ({ isModal }) => {

    const [data, setData] = useState([]);
    const [itemDesc, setItemDesc] = useState([]);
    const [modalTitle, setModalTitle] = useState('')
    const [itemIdForModal, setItemIdForModal] = useState("1")
    const [showItemModal, setShowItemModal] = useState(false)
    const [historyDeptCode, setHistoryDeptCode] = useState(0)


    const getData = () => {
        masterService.getAllItemChangeHistory().then((res) => {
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
                title={"Update Log"}
            />}

            <div className='daitable'>
                <Table className="table table-bordered table-hover" size="xl" >
                    <thead>
                        <tr>
                            {/* <th style={{ textAlign: 'center' }}>deptid</th> */}
                            <th style={{ textAlign: 'center', width: "5%" }}>Sl. No.</th>
                            <th style={{ textAlign: 'center', width: "85%" }}>Department</th>
                            {/* <th style={{ textAlign: 'center' }}>secdeptname</th>
                        <th style={{ textAlign: 'center' }}>itemid</th>
                        <th style={{ textAlign: 'center' }}>item</th>
                        <th style={{ textAlign: 'center' }}>itemdesc</th> */}
                            <th style={{ textAlign: 'center', width: "10%" }}>Update Count</th>
                        </tr>
                    </thead>
                    <tbody>
                        {
                            itemDesc.map(x => <>
                                <tr>
                                    <td style={{ backgroundColor: "rgb(185, 185, 189)", fontWeight: "bold", textAlign: "left" }} colSpan={2}> {x} </td>
                                    <td style={{ backgroundColor: "rgb(185, 185, 189)", textAlign: "center" }}>
                                        <span
                                            className='hover-color'
                                            onClick={() => {
                                                openModal(data[x][0], 0)
                                            }}
                                        >
                                            {data[x].map(x => (parseInt(x?.noOfUpdated))).reduce((a, b) => a + b, 0)}
                                        </span>

                                    </td>
                                </tr>
                                {
                                    data[x].map((y, id) => <>
                                        <tr>
                                            {/* <td style={{ textAlign: 'center' }}>{y?.deptId}</td> */}
                                            <td style={{ textAlign: 'center' }}>{id + 1}</td>
                                            <td style={{ textAlign: 'left' }}>{y?.item + " " + y?.deptName}</td>
                                            {/* <td style={{ textAlign: 'center' }}>{y?.secDeptName}</td>
                                        <td style={{ textAlign: 'center' }}>{y?.itemId}</td>
                                        <td style={{ textAlign: 'center' }}>{y?.item}</td>
                                        <td style={{ textAlign: 'center' }}>{y?.itemDesc}</td> */}
                                            <td style={{ textAlign: 'center' }}>
                                                <span
                                                    className='hover-color'
                                                    onClick={() => {
                                                        openModal(y, y?.deptId)
                                                    }}
                                                >
                                                    {y?.noOfUpdated}
                                                </span>
                                            </td>
                                        </tr>
                                    </>)
                                }
                            </>)
                        }
                    </tbody>
                </Table>
            </div>

            <AllItemModal
                show={showItemModal}
                setShow={setShowItemModal}
                modalTitle={modalTitle}
                itemId={itemIdForModal}
                historyDeptCode={historyDeptCode}
            />

        </Container>
    </>)

}
export default AllItemEditHistory;

const AllItemModal = ({ show, setShow, modalTitle, itemId, historyDeptCode }) => {

    const getItemHistoryComponent = (itemId) => {
        let component = <></>;
        switch (itemId) {
            case "1":
                component = <NewVisionMst historyDeptCode={historyDeptCode} isHistoryModal={true} />;
                break;
            case "2A":
            case "2B":
            case "2C":
                component = <SchemeMasterSimple historyDeptCode={historyDeptCode} isHistoryModal={true} />;
                break;
            case "3":
                component = <EarlierProgramsMaster historyDeptCode={historyDeptCode} isHistoryModal={true} />;
                break;
            case "4":
                component = <WhitePapersMst historyDeptCode={historyDeptCode} isHistoryModal={true} />;
                break;
            case "5":
                component = <ItemFivePostsVisitsOfHcm historyDeptCode={historyDeptCode} isHistoryModal={true} />;
                break;
            case "6A":
            case "6B":
                component = <ItemSixBileteralIssuesMaster code={itemId} heading={"TEST"} isNotModal={true} historyDeptCode={historyDeptCode} isHistoryModal={true} />;
                break;
            case "7A":
            case "7B":
                component = <ItemSevenEducatInstitMaster code={itemId} heading={"TEST"} isNotModal={true} historyDeptCode={historyDeptCode} isHistoryModal={true} />;
                break;
            case "8(i)":
                component = <Item8iService isModal={true} historyDeptCode={historyDeptCode} isHistoryModal={true} />;
                break;
            case "8(ii)":
                component = <Item8iiService isModal={true} />;
                break;
            case "9":
                component = <ItemNineMst historyDeptCode={historyDeptCode} isHistoryModal={true} />;
                break;
            case "10C":
                component = <ItemTenMstServiceScreen isModal={true} historyDeptCode={historyDeptCode} isHistoryModal={true} />;
                break;
            case "12":
                component = <Item12Service isModal={true} />;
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
