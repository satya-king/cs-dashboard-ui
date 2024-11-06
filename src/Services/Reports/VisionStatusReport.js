import React, { useEffect, useRef, useState } from 'react';
import { Button, Col, Container, Row } from 'react-bootstrap';
import { useReactToPrint } from 'react-to-print';
import XLSX from "xlsx";
import FormHeader from '../../Components/Header/FormHeader';
import StickyRowTopStrip from '../../Components/utils/StickyRowTopStrip';
import { EXECEL_ICON, PDF_ICON } from '../CommonServices/commonFunctions';
import masterService from '../CommonServices/masterService';
import REGTable from '../Tables/RegularTable';
import samplePDF from '../../Assets/docs/ItemOne.pdf';


const VisionStatusReport = () => {

    const [visionList, setVisionList] = useState([]);
    const [deptList, setDeptList] = useState([]);
    const [groupedData, setGroupedData] = useState({});

    useEffect(() => {
        getdeptList()
    }, [])

    const eSignPdf = samplePDF;

    const openPdfInNewTab = () => {
        window.open(eSignPdf, '_blank');
    };

    const getdeptList = () => {
        masterService.getVisionDataList().then(res => {
            // setVisionList(res?.data)
            groupData(res?.data)
            console.log("my resp", visionList)
        })
    }

    const groupDataOld = (data) => {
        let namesVar = []
        data.map(x => {
            var tempName = x?.deptName;
            if (!namesVar.includes(tempName)) {
                namesVar.push(tempName)
            }
        })
        // console.log('xyz', namesVar);

        let collectVar = {}
        // data.map(x => {
        //     var tempName = x?.deptName;
        //     if(!collectVar.includes(tempName)){
        //         collectVar.push(tempName)
        //     }
        // })
    

        namesVar.forEach(y => {
            const tempCollect = {
                '1A': data.filter(x => x && x.deptName === y && x.itemId === '1A'),
                '1B': data.filter(x => x && x.deptName === y && x.itemId === '1B'),
            };
            collectVar[y] = tempCollect;
        });
       

        console.log('xyz', {
            names: namesVar,
            collect: collectVar
        });

        setGroupedData({
            names: namesVar,
            collect: collectVar
        });

    }
    //for grouping the data
    const groupData = (data) => {
        let namesVar = []
        //for department names grouping
        data.map(x => {
            var tempName = x?.deptName;
            if (!namesVar.includes(tempName)) {
                namesVar.push(tempName)
            }
        })
        // console.log('xyz', namesVar);

        //let collectVar = {}
        let finalVar = []
        //for item Id & name grouping
        namesVar.forEach(y => {
            finalVar.push({
                itemId: (y),
                itemName: (y)
            })
            finalVar.push({
                itemId: ('1A'),
                itemName: ('1A')
            })
            data.filter(x => (x?.deptName == y && x?.itemId == '1A')).map(z => {
                finalVar.push(z)
            })
            finalVar.push({
                itemId: ('1B'),
                itemName: ('1B')
            })
            data.filter(x => (x?.deptName == y && x?.itemId == '1B')).map(z => {
                finalVar.push(z)
            })
        })

        console.log('xyz', finalVar);
        setVisionList(data)
        setDeptList(namesVar)


        // setGroupedData({
        //     names: namesVar,
        //     collect: collectVar
        // });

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
        // {
        //     id: "Dept",
        //     Header: () => <div style={{ textAlign: "center" }}>Item Name</div>,
        //     Footer: '',
        //     accessor: (originalRow, index) => originalRow?.itemId + " - " + originalRow?.itemName,
        //     Cell: ({ cell: { value } }) => (< div style={{ textAlign: "left" }}>{value}</div>)
        // },
        {
            id: "Item Question",
            Header: () => <div style={{ textAlign: "center" }}>Description</div>,
            Footer: '',
            accessor: (originalRow, index) => originalRow?.itemDesc,
            Cell: ({ cell: { value } }) => (< div style={{ textAlign: "left" }}>{value}</div>)
        },
        {
            id: "Summary",
            Header: () => <div style={{ textAlign: "center" }}>Description Status</div>,
            Footer: '',
            accessor: (originalRow, index) => originalRow?.status,
            Cell: ({ cell: { value } }) => (< div style={{ textAlign: "left" }}>{value}</div>)
        },
        {
            id: "Next Steps",
            Header: () => <div style={{ textAlign: "center" }}>Remarks</div>,
            Footer: '',
            accessor: (originalRow, index) => originalRow?.annexRemarks,
            Cell: ({ cell: { value } }) => (< div style={{ textAlign: "left" }}>{value}</div>)
        },

        ,

    ]
    //for excell
    function getExportFileBlob({ columns, data, fileType }) {

        const fileName = "Item One";
        const sheetName = "ItemOne";

        if (fileType === "xlsx") {
            /// Headers of excel  columns
            const header = [
                "SNo",
                "Description",
                "Description Status",
                "Remarks",
            ]
            /// same as accessor in columns
            const columnsIds = {
                "Description": 'itemDesc',
                "Description Status": 'status',
                "Remarks": 'annexRemarks',
            }
            const compatibleData = data.map((row) => {
                const obj = {};
                header.forEach((col, index) => {
                    console.log("xyz", row);
                    console.log("xyz", columnsIds[col]);

                    if (col != "SNo")
                        obj[col] = row[columnsIds[col]] || '';
                    else
                        obj[col] = index + 1;
                });
                return obj;
            });

            let wb = XLSX.utils.book_new();
            let ws1 = XLSX.utils.json_to_sheet(compatibleData, { header });
            XLSX.utils.book_append_sheet(wb, ws1, sheetName);
            XLSX.writeFile(wb, `${fileName || 'Data'}.xlsx`);
        }
        return false;
    }

    //for pdf
    const componentRef = useRef();
    const handlePrint = useReactToPrint({
        content: () => componentRef?.current,
        documentTitle: 'ITEM 1',
        pageStyle: { size: 'A4' }
    });

    return (
        <>
            <FormHeader formHeading="" className=""></FormHeader>
            <Container fluid className='outer-page-content-container-big-large-withoutstyle'>
                <Row className='mb-4'>
                    <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12} className="page-titlespacing mb-0 ">
                        <div className="inner-herbpage-service-title-menu m-0">
                            <h1 className=''>Vision Report </h1>
                        </div>
                    </Col>
                </Row>
            </Container>
            <Container className="outer-page-content-container-big-large ">
                <StickyRowTopStrip />

                {visionList?.length > 0 && <div ref={componentRef}>

                    <Row>
                        <Col xs={12} sm={12} md={5} lg={5} xl={5} xxl={5}>
                            <Button
                                variant="primary"
                                onClick={openPdfInNewTab}
                                style={{ marginTop: '20px' }}
                            >
                                Preparation of Vision Document - Swarna Andhra @ 2047
                            </Button>
                        </Col>
                        <Col xs={12} sm={12} md={5} lg={5} xl={5} xxl={5}> </Col>
                        <Col xs={12} sm={12} md={2} lg={2} xl={2} xxl={2} className='d-flex justify-content-end align-items-center'>
                            {/* pdf button */}
                            <Button
                                variant="outline-danger"
                                size='lg'
                                onClick={() => { handlePrint() }}
                            >
                                <PDF_ICON />
                            </Button>
                            {/*excell button */}
                            <Button
                                variant="outline-success"
                                size='lg'
                                onClick={() => {
                                    getExportFileBlob({
                                        columns: columns,
                                        data: visionList,
                                        fileType: 'xlsx'
                                    })
                                }} >
                                <EXECEL_ICON />
                            </Button>{' '}
                        </Col>
                    </Row>&nbsp;

                    {
                        deptList.map(x =>
                            <>
                                <div className="border: 3px solid #3498db; background-color: #d4edda; padding: 10px; display: inline-block; margin: 20px;">
                                    {/* <h2 className="margin: 0; font-size: 24px; color: #333;"><b>{x}</b></h2> */}
                                    <h2 className="margin: 20px;" style={{ backgroundColor: 'whitesmoke', color: 'GrayText' }}>
                                        <span className="border: 2px solid #dc3545; background-color: #f8d7da; padding: 5px; border-radius: 4px; color: #dc3545;">
                                            <b><u>{x} :</u></b>
                                        </span>
                                    </h2>
                                </div>
                                {/* <div style={{border:'5px solid'}}>
                                    <h2><b><u>{x}</u></b></h2>
                                </div> */}

                                <h3>
                                    <span style={{
                                         border: '0px solid', color: 'rosybrown', backgroundColor: 'whitesmoke', fontStyle: 'italic' }}>{`(1A) - Vision Document`}</span>
                                </h3>
                                <Row className="mt-2">
                                    <Col xs={12} sm={12} 
                                    md={12} lg={12} xl={12} xxl={12}>
                                        <REGTable
                                            columns={columns}
                                            data={visionList.filter(y => (
                                                (y?.deptName == x) && (y?.itemId == '1A')))}
                                            pagination={true}
                                            paginationPerPage="10"

                                            persistTableHead={true}
                                        />
                                    </Col>
                                </Row>
                                <h3>
                                    <span style={{ border: '0px solid', 
                                        color: 'sandybrown', backgroundColor: 'whitesmoke', fontStyle: 'italic' }}>{`(1B) - GSDP Sensation`}</span>
                                </h3>
                                <Row className="mt-2">
                                    <Col xs={12} sm={12} md={12} lg={12} 
                                    xl={12} xxl={12}>
                                        <REGTable
                                            columns={columns}
                                            data={visionList.filter(y => (
                                                (y?.deptName == x) && (y?.itemId == '1B')))}
                                            pagination={true}
                                            paginationPerPage="10"

                                            persistTableHead={true}
                                        />
                                    </Col> </Row>
                               

                            </>
                        ) }
                   
                </div>

                }

                {/* {
                    groupedData.names && <>
                        {
                            groupedData.names.map(x => 
                                <>
                                {x} <br />
                                <span>1A</span>
                                <br />
                                {
                                    groupedData.collect[x]['1A'].map(y =>
                                         <>
                                        {y?.itemDesc}<br />
                                    </>)
                                }
                                <span>1B</span><br />
                                {
                                    groupedData.collect[x]['1B'].map(y => <>
                                        {y?.itemDesc}<br />
                                    </>)
                                }
                            </>)
                        }
                    </>
                } */}



            </Container > </>

       
    )

}
export default VisionStatusReport;