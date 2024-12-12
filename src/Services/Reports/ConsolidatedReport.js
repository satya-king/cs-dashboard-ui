import React, { useEffect, useState } from 'react';
import { Button, Col, Container, Modal, Row } from "react-bootstrap";
import masterService from '../CommonServices/masterService';
import FormHeader from '../../Components/Header/FormHeader';
import StickyRowTopStrip from '../../Components/utils/StickyRowTopStrip';
import REGTable from '../Tables/RegularTable';
import { PDF_ICON, VIEW_ICON } from '../CommonServices/commonFunctions';
import Item1StatusReport from './Item1StatusReport';
import TwoLevelReport from './CommonReport/TwoLevelReport';
import Scheme3Report from './Scheme3Report';
import Scheme4Report from './Scheme4Report';
import Scheme5Report from './Scheme5Report';
import Item6SummaryModal from './Item6SummaryModal';
import Item7SummaryModal from './Item7SummaryModal';
import ItemNineReport from '../MasterServices/ItemNineReport';
import Item8iService from '../MasterServices/Item8iService';
import Item8iiService from '../MasterServices/Item8iiService';
import ItemTenMstServiceScreen from '../MasterServices/ItemTenMstServiceScreen';
import Item12Service from '../MasterServices/Item12Service';
import NewVisionMst from '../MasterServices/NewVisionMst';
import SchemeMasterSimple from '../MasterServices/SchemeMasterSimple';
import EarlierProgramsMaster from '../MasterServices/EarlierProgramsMaster';
import WhitePapersMst from '../MasterServices/WhitePapersMst';
import ItemFivePostsVisitsOfHcm from '../MasterServices/ItemFivePostsVisitsOfHcm';
import ItemSixBileteralIssuesMaster from '../MasterServices/ItemSixBileteralIssuesMaster';
import ItemSevenEducatInstitMaster from '../MasterServices/ItemSevenEducatInstitMaster';

const ConsolidatedReport = ({ isTypeTwo }) => {
    const [data, setData] = useState([]);
    const [pdfUrl, setPdfUrl] = useState('')
    const [showPdfModal, setShowPdfModal] = useState(false)
    const [modalTitle, setModalTitle] = useState('')
    const [itemIdForModal, setItemIdForModal] = useState("1")
    const [showItemModal, setShowItemModal] = useState(false)


    const getSchemeMst = () => {
        masterService.getSchemeItemMst().then((res) => {
            setData(res?.data);
        });
    };

    const showPdf = (pdfData) => {
        const url = window.URL.createObjectURL(new Blob([pdfData], { type: "application/pdf" }));
        setPdfUrl(url)
        setShowPdfModal(true);
    }

    const getSummaryPdf = (url) => {
        masterService.downloandSchemePdf(url).then(res => {
            if (res.data) {
                showPdf(res.data)
            }
        });
    };
    const getStaticPdf = (url) => {
        masterService.downloandSchemeDetailPdf(url).then(res => {
            if (res.data) {
                showPdf(res.data)
            }
        });
    };

    const computeSummary = (item) => {
        if (item?.isSummaryDynamic) {
            return <>
                {
                    ((item?.summaryDynamicUrl == null) || (item?.summaryDynamicUrl == "-")) ? <>
                        -
                    </> : <>
                        {/* <span>{item?.summaryDynamicUrl}</span> */}
                        <Button size='sm' data-tip="View" variant="danger"
                            onClick={() => {
                                setModalTitle(item?.itemName + ' - ' + item?.itemDescription + ' - Summary')
                                getSummaryPdf(item?.summaryDynamicUrl)
                            }}
                        >
                            <PDF_ICON />
                        </Button>
                    </>
                }
            </>
        }
        return <>
            {
                ((item?.summaryFile == null) || (item?.summaryFile == "-")) ? <>
                    -
                </> : <>
                    {/* <span>{item?.summaryFile}</span> */}
                    <Button size='sm' data-tip="View" variant="danger"
                        onClick={() => {
                            setModalTitle(item?.itemName + ' - ' + item?.itemDescription + ' - Summary')
                            getStaticPdf(item?.summaryFile)
                        }}
                    >
                        <PDF_ICON />
                    </Button>
                </>
            }
        </>
    };

    const computeDetails = (item) => {
        if (item?.isDetailsDynamic) {
            return <>
                {
                    ((item?.detailsDynamicUrl == null) || (item?.detailsDynamicUrl == "-")) ? <>
                        -
                    </> : <>
                        {/* <span>{item?.detailsDynamicUrl}</span> */}
                        <Button size='sm' data-tip="View" variant="danger"
                            onClick={() => {
                                setModalTitle(item?.itemName + ' - ' + item?.itemDescription + ' - Details')
                                getSummaryPdf(item?.detailsDynamicUrl)
                            }}
                        >
                            <PDF_ICON />
                        </Button>
                    </>
                }
            </>
        }
        return <>
            {
                ((item?.detailsFile == null) || (item?.detailsFile == "-")) ? <>
                    -
                </> : <>
                    {/* <span>{item?.detailsFile}</span> */}
                    <Button size='sm' data-tip="View" variant="danger"
                        onClick={() => {
                            setModalTitle(item?.itemName + ' - ' + item?.itemDescription + ' - Details')
                            getStaticPdf(item?.detailsFile)
                        }}
                    >
                        <PDF_ICON />
                    </Button>
                </>
            }
        </>
    };

    useEffect(() => {
        getSchemeMst();
    }, []);

    const columns = [
        {

            Header: 'Sl.No',
            width: "5%",
            accessor: (originalRow, i) => <>
                {i + 1}</>,
            Cell: ({ cell: { value } }) => (
                <div style={{
                    textAlign: "center",
                }}>
                    <span style={{
                        alignItems: "center",
                    }}>
                        {value}
                    </span>
                </div>),
        },
        {
            id: "Item",
            width: '70%',
            Header: () => <div style={{ textAlign: "left" }}>Item ( Name + Description )</div>,
            Footer: "",
            accessor: (originalRow) => originalRow?.itemName + ' - ' + originalRow?.itemDescription,
            Cell: ({ cell: { value } }) => (
                <div style={{ textAlign: "left" }}>{value}</div>
            ),
        },
        {
            id: "Action",
            width: '10%',
            Header: () => <div style={{ textAlign: "center" }}>View</div>,
            accessor: (originalRow) => (<>
                <div style={{ textAlign: "center" }}>
                    {
                        ['1', '2A', '2B', '2C', '3', '4', '5', '6A', '6B', '7A', '7B', '8(i)', '8(ii)', '9', '10(i)', '11A', '11B', '11C'].includes(originalRow?.itemName) ? <>
                            <Button size='sm' data-tip="View" variant="primary"
                                onClick={() => {
                                    if (originalRow?.itemId === 11) {
                                        const urlMap = {
                                            "11A": "https://sspensions.ap.gov.in/SSP/Home/DashBoard",
                                            "11B": "https://sand.ap.gov.in/#/auth/dashboardfive",
                                            "11C": "https://annacanteenstrust.ap.gov.in/#/publicdashboard",
                                        }
                                        const url = urlMap[originalRow?.itemName] || "";
                                        window.open(url, '_blank');
                                    }
                                    else {
                                        setModalTitle(originalRow?.itemName + ' - ' + originalRow?.itemDescription + ' - View')
                                        setItemIdForModal(originalRow?.itemName)
                                        setShowItemModal(true)
                                    }
                                }}
                            >
                                <VIEW_ICON />
                            </Button>
                        </> : <>
                            -
                        </>
                    }
                </div>
            </>)
        },
        {
            id: "Summary",
            width: '10%',
            Header: () => <div style={{ textAlign: "center" }}>Summary</div>,
            accessor: (originalRow) => (<>
                <div style={{ textAlign: "center" }}>
                    {
                        computeSummary(originalRow)
                    }
                </div>
            </>)
        },
        {
            id: "Details",
            width: '10%',
            Header: () => <div style={{ textAlign: "center" }}>Details</div>,
            accessor: (originalRow) => (<>
                <div style={{ textAlign: "center" }}>
                    {
                        computeDetails(originalRow)
                    }
                </div>
            </>)
        }
    ];

    const columnsForHistory = [
        {

            Header: 'Sl.No',
            width: "5%",
            accessor: (originalRow, i) => <>
                {i + 1}</>,
            Cell: ({ cell: { value } }) => (
                <div style={{
                    textAlign: "center",
                }}>
                    <span style={{
                        alignItems: "center",
                    }}>
                        {value}
                    </span>
                </div>),
        },
        {
            id: "Item",
            width: '70%',
            Header: () => <div style={{ textAlign: "left" }}>Item ( Name + Description )</div>,
            Footer: "",
            accessor: (originalRow) => originalRow?.itemName + ' - ' + originalRow?.itemDescription,
            Cell: ({ cell: { value } }) => (
                <div style={{ textAlign: "left" }}>{value}</div>
            ),
        },
        {
            id: "Action",
            width: '10%',
            Header: () => <div style={{ textAlign: "center" }}>View</div>,
            accessor: (originalRow) => (<>
                <div style={{ textAlign: "center" }}>
                    {
                        ['1', '2A', '2B', '2C', '3', '4', '5', '6A', '6B', '7A', '7B'].includes(originalRow?.itemName) ? <>
                            <Button size='sm' data-tip="View" variant="primary"
                                onClick={() => {
                                    setModalTitle(originalRow?.itemName + ' - ' + originalRow?.itemDescription + ' - View')
                                    setItemIdForModal(originalRow?.itemName)
                                    setShowItemModal(true)
                                }}
                            >
                                <VIEW_ICON />
                            </Button>
                        </> : <>
                            -
                        </>
                    }
                </div>
            </>)
        },
    ];

    return (
        <>

            <FormHeader />
            <Container fluid className='outer-page-content-container-big-large-withoutstyle'>
                <Row className='mb-4'>
                    <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12} className="page-titlespacing mb-0 ">
                        {/* <div className='d-flex justify-content-between'>
                                <div className="inner-herbpage-service-title-menu m-0">
                                    <h1 className=''>Context Of Items Report</h1>
                                </div>
                            </div> */}
                    </Col>
                </Row>
            </Container>

            <Container fluid className='outer-page-content-container-big-large'>
                <StickyRowTopStrip title={"Consolidated Report"} />
                <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                    <REGTable
                        columns={isTypeTwo ? columnsForHistory : columns}
                        data={data}
                        pagination={true}
                        paginationPerPage="10"
                        persistTableHead={true}
                        hideExcel={true}
                        hideSearch={true}
                    />
                </Col>
            </Container>

            <Modal
                size="xl"
                aria-labelledby="contained-modal-title-vcenter"
                centered
                show={showPdfModal}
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
                                setShowPdfModal(false);
                            }}
                        >
                            {/* Close */}
                            Close
                        </Button>
                    </Col>
                </Modal.Header>
                <Modal.Body style={{ width: "100vw", height: "85vh" }}>
                    <div>
                        <iframe src={pdfUrl} title="Example Website" style={{ width: "100%", height: "80vh" }}></iframe>
                    </div>
                </Modal.Body>
            </Modal>

            <AllItemModal
                show={showItemModal}
                setShow={setShowItemModal}
                modalTitle={modalTitle}
                itemId={itemIdForModal}
                isTypeTwo={isTypeTwo}
            />


        </>
    )
}
export default ConsolidatedReport;

const AllItemModal = ({ show, setShow, modalTitle, itemId, isTypeTwo }) => {

    const getItemComponent = (itemId) => {
        let component = <></>;
        switch (itemId) {
            case "1":
                component = <Item1StatusReport isModal={true} />;
                break;
            case "2A":
            case "2B":
            case "2C":
                component = <TwoLevelReport code={itemId} isModal={true} />;
                break;
            case "3":
                component = <Scheme3Report isModal={true} />;
                break;
            case "4":
                component = <Scheme4Report isModal={true} />;
                break;
            case "5":
                component = <Scheme5Report isModal={true} />;
                break;
            case "6A":
            case "6B":
                component = <Item6SummaryModal code={itemId} heading={"TEST"} isNotModal={true} isModal={true} />;
                break;
            case "7A":
            case "7B":
                component = <Item7SummaryModal code={itemId} heading={"TEST"} isNotModal={true} isModal={true} />;
                break;
            case "8(i)":
                component = <Item8iService isModal={true} />;
                break;
            case "8(ii)":
                component = <Item8iiService isModal={true} />;
                break;
            case "9":
                component = <ItemNineReport isModal={true} />;
                break;
            case "12":
                component = <Item12Service isModal={true} />;
                break;
            default:
                component = <ItemTenMstServiceScreen isModal={true} />;
        }

        return component
    }

    const getItemHistoryComponent = (itemId) => {
        let component = <></>;
        switch (itemId) {
            case "1":
                component = <NewVisionMst isHistoryModal={true} />;
                break;
            case "2A":
            case "2B":
            case "2C":
                component = <SchemeMasterSimple isHistoryModal={true} />;
                break;
            case "3":
                component = <EarlierProgramsMaster isHistoryModal={true} />;
                break;
            case "4":
                component = <WhitePapersMst isHistoryModal={true} />;
                break;
            case "5":
                component = <ItemFivePostsVisitsOfHcm isHistoryModal={true} />;
                break;
            case "6A":
            case "6B":
                component = <ItemSixBileteralIssuesMaster code={itemId} heading={"TEST"} isNotModal={true} isHistoryModal={true} />;
                break;
            case "7A":
            case "7B":
                component = <ItemSevenEducatInstitMaster code={itemId} heading={"TEST"} isNotModal={true} isHistoryModal={true} />;
                break;
            default:
                component = <NewVisionMst isHistoryModal={true} />;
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
                        isTypeTwo ? getItemHistoryComponent(itemId) : getItemComponent(itemId)
                    }
                    {/* </div> */}
                </Modal.Body>
            </Modal>

        </>
    )
}
