import { Field, Formik } from 'formik';
import React, { useEffect, useState } from 'react';
import { Button, Col, Container, Modal, Row } from "react-bootstrap";
import * as Yup from 'yup';
import { BiPlusCircle } from 'react-icons/bi';
import masterService from '../CommonServices/masterService';
import { EDIT_ICON, isValidNumberWithZero, PDF_ICON, showNotification, VIEW_ICON } from '../CommonServices/commonFunctions';
import FormHeader from '../../Components/Header/FormHeader';
import StickyRowTopStrip from '../../Components/utils/StickyRowTopStrip';
import REGTable from '../Tables/RegularTable';
import { useHistory } from 'react-router-dom';
import { MdClose } from 'react-icons/md';
import Item1StatusReport from './Item1StatusReport';
import TwoLevelReport from './CommonReport/TwoLevelReport';
import Scheme3Report from './Scheme3Report';
import Scheme4Report from './Scheme4Report';
import Scheme5Report from './Scheme5Report';
import Item6SummaryModal from './Item6SummaryModal';
import Item7SummaryModal from './Item7SummaryModal';
import Item8iService from '../MasterServices/Item8iService';
import ItemEightIISummary from '../../Assets/docs/ItemEightIISummary.pdf';
import ItemEightIIDetail from '../../Assets/docs/ItemEightIIDetail.pdf';
import ItemEightIIISummary from '../../Assets/docs/ItemEightIIISummary.pdf';
import ItemEightIIIDetail from '../../Assets/docs/ItemEightIIIDetail.pdf';
import ItemNineDetail from '../../Assets/docs/ItemNineDetail.pdf';
import ItemNineSummary from '../../Assets/docs/ItemNineSummary.pdf';
import ItemTenSummary from '../../Assets/docs/ItemTenSummary.pdf';
import ItemThirteenDetails from '../../Assets/docs/ItemThirteenDetails.pdf';
import ItemThirteenSummary from '../../Assets/docs/ItemThirteenSummary.pdf';
import ItemTenISummary from '../../Assets/docs/ItemTenISummary.pdf';
import ItemTenIDetail from '../../Assets/docs/ItemTenIDetail.pdf';
import ItemTenIISummary from '../../Assets/docs/ItemTenIISummary.pdf';
import ItemTenIIISummary from '../../Assets/docs/ItemTenIIISummary.pdf';
import ItemNineReport from '../MasterServices/ItemNineReport';
import ElevenApdf from '../../Assets/docs/ElevenApdf.pdf';
import ElevenBpdf from '../../Assets/docs/ElevenBpdf.pdf';
import ElevenCpdf from '../../Assets/docs/ElevenCpdf.pdf';
import ElevenDpdf from '../../Assets/docs/ElevenDpdf.pdf';
import ElevenEpdf from '../../Assets/docs/ElevenEpdf.pdf';
// import Item8iiService from '../MasterServices/Item8iiService';
import ItemTenMstServiceScreen from '../MasterServices/ItemTenMstServiceScreen';
import Item8iiServiceBulk from '../MasterServices/Item8iiServiceBulk';



const ContextOfItemsReport = ({ props, homeScreen }) => {
    const [schemeMasterData, setSchemeMasterData] = useState([]);
    const [cancelIndex, setCancelIndex] = useState('')
    const [row, setRow] = useState('')
    const [showPdfModal, setShowPdfModal] = useState(false)
    const [showItemModal, setShowItemModal] = useState(false)
    const [itemIdForModal, setItemIdForModal] = useState("1")
    const [modalTitle, setModalTitle] = useState('')
    const [pdfUrl, setPdfUrl] = useState('')
    const [schemMaxId, setSchemMaxId] = useState();
    const history = useHistory();

    const [initialValues, setInitialValues] = useState(
        {
            itemId: "",
            itemName: "",
            itemSlNo: schemMaxId,

            itemDescription: "",
            isEdit: false,
        }
    );

    const columns = [

        // {
        //     id: "Item Sl.No",
        //     Header: () => <div style={{ textAlign: "center" }}>
        //         Sl.No</div>,
        //     Footer: "",
        //     accessor: (originalRow, index) => originalRow?.itemSlNo,
        //     Cell: ({ cell: { value } }) => (
        //         <div style={{ textAlign: "center" }}>
        //             {value}</div>
        //     ),
        // },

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


        // {
        //     id: "Item",
        //     Header: () => <div style={{ textAlign: "left" }}>Item ( Name + Description )
        //     </div>,

        //     Footer: "",
        //     accessor: (originalRow, index) => originalRow?.itemName + ' - ' + originalRow?.itemDescription,
        //     Cell: ({ cell: { value } }) => (
        //         <div style={{ textAlign: "left" }}>{value}
        //         </div>
        //     ),
        // },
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
            Header: () => <div style={{ textAlign: "center" }
            }>View
            </div>,
            accessor: (originalRow) => (
                <div style={{ textAlign: "center" }
                }>
                    {[1, 2, 3, 4, 5, 6, 7, 9].includes(originalRow?.itemId) ?
                        <Button size='sm' data-tip="View" variant="primary"
                            onClick={() => {
                                setModalTitle(originalRow?.itemName + ' - ' + originalRow?.itemDescription + ' - View')
                                setItemIdForModal(originalRow?.itemName)
                                setShowItemModal(true)



                                // if (originalRow?.itemId === 1) {
                                //     // history.push("/ItemOneStatusReport");
                                //     setShowItemModal(true)
                                // }
                                // else if (originalRow?.itemId === 2) {
                                //     // history.push("/PSWiseReport")

                                //     const itemName = originalRow?.itemName
                                //     if (itemName == '2C') {
                                //         history.push("/ItemTwoCReport")
                                //     } else if (itemName == '2B') {
                                //         history.push("/ItemTwoBReport")
                                //     } else {
                                //         history.push("/ItemTwoAReport")
                                //     }
                                // }
                                // else if (originalRow?.itemId === 3) {
                                //     history.push("/ItemThreeReport")
                                // }
                                // else if (originalRow?.itemId === 4) {
                                //     history.push("/ItemFourReport")
                                // }
                                // else if (originalRow?.itemId === 5) {
                                //     history.push("/ItemFiveReport")
                                // }
                                // else if (originalRow?.itemId === 6) {
                                //     // history.push("/ItemSixReport")
                                //     const itemName = originalRow?.itemName
                                //     if (itemName == '6A') {
                                //         history.push("/ItemSixASummaryModal")
                                //     } else {
                                //         history.push("/ItemSixBSummaryModal")
                                //     }
                                // }
                                // else if (originalRow?.itemId === 7) {
                                //     // history.push("/ItemSevenReport")
                                //     const itemName = originalRow?.itemName
                                //     if (itemName == '7A') {
                                //         history.push("/ItemSevenASummaryModal")
                                //     } else {
                                //         history.push("/ItemSevenBSummaryModal")
                                //     }
                                // }
                            }}
                        >
                            {[1, 2, 3, 4, 5, 6, 7, 9].includes(originalRow?.itemId) && <VIEW_ICON />}
                        </Button>
                        : ([8, 10, 11].includes(originalRow?.itemId) && (["8(i)", "8(ii)", "10(i)", "11A", "11B", "11C"].includes(originalRow?.itemName))) ?
                            <Button size='sm' data-tip="View" variant="primary"
                                onClick={() => {
                                    if (originalRow?.itemId === 11) {
                                        var url = "https://sspensions.ap.gov.in/SSP/Home/DashBoard";
                                        if (originalRow?.itemName == "11C") {
                                            url = "https://annacanteenstrust.ap.gov.in/#/publicdashboard";
                                        } else if (originalRow?.itemName == "11B") {
                                            url = "https://sand.ap.gov.in/#/auth/dashboardfive";
                                        }
                                        // window.location.href = url;
                                        window.open(url, '_blank');
                                    }
                                    else if ((originalRow?.itemId === 8) || (originalRow?.itemId === 10)) {
                                        setModalTitle(originalRow?.itemName + ' - ' + originalRow?.itemDescription + ' - View')
                                        setItemIdForModal(originalRow?.itemName)
                                        setShowItemModal(true)
                                    }

                                }}
                            >
                                {[8, 10, 11].includes(originalRow?.itemId) && <VIEW_ICON />}
                            </Button>
                            : '-'}
                </div>
            ),
            button: true,
        },
        // {
        //     id: "Summary",
        //     Header: () => <div style={{ textAlign: "center" }}>CMO Summary</div>,
        //     accessor: (originalRow) => (
        //         <div style={{ textAlign: "center" }}>
        //             {
        //                 ['1', '2A', '2B', '2C', '3', '4', '5', '6A', '6B', '7A', '7B', '8(ii)', '13', '12A', '12B', '12C', '12D', '12E'].includes(originalRow?.itemName) ?

        //                     <Button size='sm' data-tip="View" variant="danger"
        //                         onClick={() => {
        //                             setModalTitle(originalRow?.itemName + ' - ' + originalRow?.itemDescription + ' - CMO Wise Summary')
        //                             if (originalRow?.itemId === 1) {
        //                                 getSummary1Pdf();
        //                             }
        //                             else if (originalRow?.itemId === 2) {
        //                                 getSummary2Pdf(originalRow?.itemName)
        //                             }
        //                             else if (originalRow?.itemId === 3) {
        //                                 getSummaryPdf(3)
        //                             }
        //                             else if (originalRow?.itemId === 4) {
        //                                 getSummaryPdf(4)
        //                             }
        //                             else if (originalRow?.itemId === 5) {
        //                                 getSummaryPdf(5)
        //                             }
        //                             else if (originalRow?.itemId === 6) {
        //                                 getSummary6Pdf(originalRow?.itemName)
        //                             }
        //                             else if (originalRow?.itemId === 7) {
        //                                 getSummary7Pdf(originalRow?.itemName)
        //                             }

        //                             else if (originalRow?.itemName === "8(ii)") {

        //                                 getSummary8Pdf()
        //                             }
        //                             else if (originalRow?.itemId == "13") {
        //                                 getSummary13Pdf()
        //                             }
        //                             else if (originalRow?.itemId == "12") {
        //                                 Item12Files(originalRow?.itemName)
        //                             }
        //                         }}
        //                     >

        //                         {[1, 2, 3, 4, 5, 6, 7, 8, 13, 12].includes(originalRow?.itemId) && <PDF_ICON />}
        //                     </Button>

        //                     : '-'}
        //         </div>
        //     ),
        //     button: true,
        // },
        {
            id: "Secretariat Summary",
            width: '10%',
            Header: () => <div style={{ textAlign: "center" }}> Summary</div>,
            accessor: (originalRow) => (
                <div style={{ textAlign: "center" }}>
                    {
                        ['1', '2A', '2B', '2C', '3', '4', '5', '6A', '6B', '7A', '7B', '8(ii)', '8(i)', '8(iii)', '9', '10(i)', '10(ii)', '10(iii)', '11D', '11E', '12', '13'].includes(originalRow?.itemName) ?

                            <Button size='sm' data-tip="View" variant="danger"
                                onClick={() => {
                                    setModalTitle(originalRow?.itemName + ' - ' + originalRow?.itemDescription + ' - Secretariat Wise Summary')
                                    if ((originalRow?.itemId === 3) || (originalRow?.itemId === 5) || (originalRow?.itemId === 1) || (originalRow?.itemId === 8 && (originalRow?.itemName === '8(i)'))) {
                                        getItemSummarySecWisePdf(originalRow?.itemName);
                                    }
                                    else if (originalRow?.itemId === 4) {
                                        getSummaryPdf(4)
                                    }
                                    else if (originalRow?.itemId === 7) {
                                        getSummary7Pdf(originalRow?.itemName)
                                    }
                                    else if (originalRow?.itemId === 6) {
                                        getItem6SummarySecWisePdf(originalRow?.itemName)
                                    }
                                    else if (originalRow?.itemId === 2) {
                                        get2SecWiseSummaryPdf(originalRow?.itemName)
                                    }
                                    else if ((originalRow?.itemId === 8) || (originalRow?.itemId === 10) || (originalRow?.itemId === 9)) {
                                        ItemNewFiles(originalRow?.itemName);
                                    }
                                    else if ((originalRow?.itemId == "11") || originalRow?.itemId == "13") {
                                        Item12Files(originalRow?.itemName)
                                    }
                                    else if (originalRow?.itemId == "12") {
                                        get13SecWiseSummaryPdf(originalRow?.itemName)
                                    }
                                }}
                            >
                                {([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13].includes(originalRow?.itemId)) && <PDF_ICON />}
                            </Button>
                            : '-'}
                </div>
            ),
            button: true,
        },
        {
            id: "details",
            width: '10%',
            Header: () => <div style={{ textAlign: "center" }}>Details</div>,
            accessor: (originalRow) => (
                <div style={{ textAlign: "center" }}>
                    {([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 13].includes(originalRow?.itemId) && (!(['8(i)', '8(ii)', '10(ii)', '10(iii)'].includes(originalRow?.itemName)))) ?
                        <Button size='sm' data-tip="View" variant="danger"
                            onClick={() => {
                                setModalTitle(originalRow?.itemName + ' - ' + originalRow?.itemDescription + ' - Details')
                                if (originalRow?.itemId === 1) {
                                    getItem1Pdf();
                                }
                                else if (originalRow?.itemId === 2) {
                                    getItem2Pdf("getItem" + originalRow?.itemName + "Pdf")
                                }
                                else if (originalRow?.itemId === 3) {
                                    getItemPdf(3)
                                }
                                else if (originalRow?.itemId === 4) {
                                    getItemPdf(4)
                                }
                                else if (originalRow?.itemId === 5) {
                                    getItemPdf(5)
                                }
                                else if (originalRow?.itemId === 6) {
                                    getItem6Pdf(originalRow?.itemName)
                                }
                                else if (originalRow?.itemId === 7) {
                                    getItem7Pdf(originalRow?.itemName)
                                }
                                else if (originalRow?.itemId === 9) {
                                    Item12Files(originalRow?.itemName)
                                }
                                else if (originalRow?.itemId === 8) {
                                    Item12Files(originalRow?.itemName)
                                }
                                else if (originalRow?.itemId === 10) {
                                    ItemNewFiles(originalRow?.itemName + "D")
                                }
                                else if (originalRow?.itemId == 12) {
                                    getSummary13Pdf()
                                }
                                else if (originalRow?.itemId == 13) {
                                    Item12Files(originalRow?.itemName + "D")
                                }
                            }}
                        >
                            {([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 13].includes(originalRow?.itemId)) && <PDF_ICON />}
                        </Button>
                        : '-'}
                </div>
            ),
            button: true,
        }
    ];

    const Item12Files = (itemName) => {
        let url = ""
        if (itemName == "11A") {
            url = ElevenApdf
        }
        if (itemName == "11B") {
            url = ElevenBpdf
        }
        if (itemName == "11C") {
            url = ElevenCpdf
        }
        if (itemName == "11D") {
            url = ElevenDpdf
        }
        if (itemName == "11E") {
            url = ElevenEpdf
        }
        if (itemName == "13") {
            url = ItemThirteenSummary
        }
        if (itemName == "13D") {
            url = ItemThirteenDetails
        }
        if (itemName == '8(ii)') {
            url = ItemEightIIDetail
        }
        if (itemName == '8(iii)') {
            url = ItemEightIIIDetail
        }
        if (itemName == '9') {
            url = ItemNineDetail
        }
        setPdfUrl(url)
        setShowPdfModal(true);

    };

    const ItemNewFiles = (itemName) => {
        let url = ""
        if (itemName == "8(ii)") {
            url = ItemEightIISummary
        }
        if (itemName == "8(iii)") {
            url = ItemEightIIISummary
        }
        if (itemName == "9") {
            url = ItemNineSummary
        }
        if (itemName == "10(i)") {
            url = ItemTenISummary
        }
        if (itemName == "10(i)D") {
            url = ItemTenIDetail
        }
        if (itemName == "10(ii)") {
            url = ItemTenIISummary
        }
        if (itemName == "10(iii)") {
            url = ItemTenIIISummary
        }
        setPdfUrl(url)
        setShowPdfModal(true);
    };

    const getSchemeMst = () => {
        masterService.getSchemeItemMst().then((res) => {
            setSchemeMasterData(res?.data);
        });
    };
    const getMaximumSchemeId = () => {
        masterService.getMaxSchemeItemId().then((res) => {
            setSchemMaxId(res?.data);
        });
    };


    useEffect(() => {
        getSchemeMst();
        getMaximumSchemeId();
    }, []);


    const showPdf = (pdfData) => {
        const url = window.URL.createObjectURL(new Blob([pdfData], { type: "application/pdf" }));
        setPdfUrl(url)
        // let tab = window.open();
        // tab.location.href = url;
        setShowPdfModal(true);
    }


    const getSummaryPdf = (key) => {
        masterService.viewSchemeSummary4and5Pdf(key).then(res => {
            if (res.data) {
                showPdf(res.data)
            }
        });
    };

    const getSummary2Pdf = (key) => {
        masterService.viewSchemeSummaryPdf(key).then(res => {
            if (res.data) {
                showPdf(res.data)
            }
        });
    };

    const getSummary1Pdf = () => {
        masterService.viewItemOneSummaryPdf().then(res => {
            if (res.data) {
                showPdf(res.data)
            }
        });
    };

    const getSummary7Pdf = (key) => {
        masterService.viewItemSevenSummaryPdf(key).then(res => {
            if (res.data) {
                showPdf(res.data)
            }
        });
    };
    const getSummary8Pdf = () => {
        masterService.getItem8ReportPdfGeneration().then(res => {
            if (res.data) {
                showPdf(res.data)
            }
        });
    };
    const getSummary13Pdf = () => {
        masterService.getItem13ReportPdfGeneration().then(res => {
            if (res.data) {
                showPdf(res.data)
            }
        });
    };
    const getSummary6Pdf = (key) => {
        masterService.viewItem6SummaryPdf(key).then(res => {
            if (res.data) {
                showPdf(res.data)
            }
        });

    };

    const getItemPdf = (key) => {
        masterService.viewSchemeItem4and5Pdf(key).then(res => {
            if (res.data) {
                showPdf(res.data)
            }
        });
    };


    const getItem2Pdf = (url) => {
        masterService.downloandSchemePdf(url).then(res => {
            if (res.data) {
                showPdf(res.data)
            }
        });
    };
    const getItem1Pdf = () => {
        masterService.viewItemOneDetailsPdf().then(res => {
            if (res.data) {
                showPdf(res.data)
            }
        });
    };

    const getItem7Pdf = (key) => {
        masterService.viewItemSevenDetailsPdf(key).then(res => {
            if (res.data) {
                showPdf(res.data)
            }
        });
    };
    const getItem6Pdf = (key) => {
        masterService.viewItem6DetailsPdf(key).then(res => {
            if (res.data) {
                showPdf(res.data)
            }
        });
    };

    const getItem9Pdf = () => {
        masterService.viewItemNinePdf()
            .then(res => {
                if (res.data) {
                    showPdf(res.data)
                }
            });
    };

    const getSummary10Pdf = () => {
        masterService.getItem10Pdf().then(res => {
            if (res.data) {
                showPdf(res.data)
            }
        });
    };

    const get2SecWiseSummaryPdf = (scheme) => {
        masterService.get2SecWiseSummaryPdf(scheme).then(res => {
            if (res.data) {
                showPdf(res.data)
            }
        });
    };
    const get13SecWiseSummaryPdf = (scheme) => {
        masterService.get13SecWiseSummaryPdf(scheme).then(res => {
            if (res.data) {
                showPdf(res.data)
            }
        });
    };


    const localHistory = window.history;

    const getItemSummarySecWisePdf = (itemName) => {
        masterService.getItemSummarySecWisePdf(itemName).then(res => {
            if (res.data) {
                showPdf(res.data)
            }
        });
    };
    const getItem6SummarySecWisePdf = (itemName) => {
        masterService.getItem6SummarySecWisePdf(itemName).then(res => {
            if (res.data) {
                showPdf(res.data)
            }
        });
    };


    return (
        <>
            <div>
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
                    <Row className="mb-2">
                        <Col xs={12} sm={12} md={12} lg={9} xl={9} xxl={9}> </Col>
                        <Col xs={12} sm={12} md={3} lg={3} xl={3} xxl={3} style={{ textAlign: 'right' }} > </Col>
                    </Row>



                    <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                        <REGTable
                            columns={columns}
                            data={schemeMasterData}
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
                />

            </div>




        </>

    )
}
export default ContextOfItemsReport;

const AllItemModal = ({ show, setShow, modalTitle, itemId }) => {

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
            case "9":
                component = <ItemNineReport isModal={true} />;
                break;
            case "8(i)":
                component = <Item8iService isModal={true} />;
                break;
            case "8(ii)":
                component = <Item8iiServiceBulk isModal={true} />;
                break;
            default:
                component = <ItemTenMstServiceScreen isModal={true} />;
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
                        getItemComponent(itemId)
                    }
                    {/* </div> */}
                </Modal.Body>
            </Modal>

        </>
    )
}