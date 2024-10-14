import { useEffect, useState ,useRef} from "react";
import masterService from "./masterService";
import FormHeader from "../../Components/Header/FormHeader";
import { Button, Col, Container, Row } from "react-bootstrap";
import { Button as ButtonAntD } from 'antd'
import { DELETE_ICON, DeleteConfirmationPopupWithIcon2, DOWNLOAD_ICON, excelTemplateAadhar, excelTemplatePaidData, EXECEL_ICON, showNotification, UPLOAD_ICON } from "./commonFunctions";
import StickyRowTopStrip from "../../Components/utils/StickyRowTopStrip";

const DownloanFiles = () => {
    const [fileDownloaded, setFileDownloaded] = useState(false);
    const [noOfFiles, setNoOfFiles] = useState(0);
    const [deleteData, setDeleteData] = useState([]);
    const paidExcelInputRef = useRef(null);


    const [file, setFile] = useState(null);

    const handleFileChange = (e) => {
        setFile(e.target.files[0]);
    };
    const resetData = () => {
        masterService.getResetData().then(res => {
            if (res.data.status === 'success') {
                showNotification("success", res.data.message)
                setDeleteData(res?.data)
            }

        })
    }

    useEffect(() => {
        masterService.getNoOfFiles().then(res => {
            setNoOfFiles(res?.data)
        })
    }, [])

    // const handleDownload = async () => {
    //     try {

    //         masterService.getFileToDownload().then(res => {
    //             console.log("res == ", res);
    //             // console.log("res == ", res?.data);
    //             const blob = res?.data;
    //             console.log("Blob:", blob);

    //             if (blob instanceof Blob) {
    //                 const url = window.URL.createObjectURL(blob);
    //                 const a = document.createElement('a');
    //                 a.href = url;
    //                 a.download = 'Satya.txt'; // Filename specified in the backend code
    //                 document.body.appendChild(a);
    //                 a.click();
    //                 window.URL.revokeObjectURL(url);
    //                 setFileDownloaded(true);
    //             } else {
    //                 console.error("Response is not a Blob:", blob);
    //             }
    //         })

    //     } catch (error) {
    //         console.error('Error downloading file:', error);
    //     }
    // };

    const handleDownload = async () => {
        try {
            const currentDate = new Date(); // Get current date
            for (let i = 0; i < noOfFiles; i++) {
                const seqVal = await masterService.getNextSeqValue();
                const response = await masterService.getFileToDownload(i);
                console.log("sseqVal == ", seqVal);

                const formattedDate = currentDate.toLocaleDateString('en-GB').split('/').reverse().join(''); // Format date as ddMMyyyy
                const fileName = `UID-MAP-APFS-APFS1053-${formattedDate}-${seqVal?.data}-INP.txt`;

                const blob = response?.data;
                const url = window.URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url;
                // a.download = `data_part_${i + 1}.txt`;
                a.download = fileName;
                document.body.appendChild(a);
                a.click();
                window.URL.revokeObjectURL(url);
                document.body.removeChild(a);
            }
            setFileDownloaded(true)
        } catch (error) {
            console.error('Error downloading files:', error);
        }
    };


    const handleUpload = () => {
        const formData = new FormData();
        formData.append("file", file);

        masterService.uploadFile(formData).then(response => {
            showNotification("success", "File uploaded successfully");
        })
            .catch(error => {
                console.error("Error uploading the file", error);
            });
    };

    const divStyle = {
        backgroundColor: 'lightblue',
        padding: '10px',
        border: '2px solid #000;',
        borderRadius: '15px',
        color: 'darkblue',
        textAlign: 'left',
    };

    const iconStyle = {
        fontSize: '24px', // Set the font size
        color: 'blue',    // Set the icon color
        marginRight: '8px', // Add some space between the icon and text
    };

    const paidExcelHeaders = { 'Aadhar No': '' }
    return (


        <>
            <FormHeader formHeading=""></FormHeader>

            <Container className="outer-page-content-container-big-large-withoutstyle">
                <Row className='mb-3'>
                    <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12} className="page-titlespacing">
                        <div className="inner-herbpage-service-title-menu">
                            <h1>Processing Files</h1>
                        </div>
                    </Col>
                </Row>
            </Container>

            <Container className="outer-page-content-container-big-large">
                <StickyRowTopStrip />
                <div
                    style={divStyle}
                >
                    <Row>
                        <Col xs={12} sm={12} md={2} lg={7} xl={7} xxl={7} className="d-flex flex-row justify-content-end">
                            <Button variant='' className='btn btn-link text-decoration-none'
                                onClick={() => {
                                    let fileName = 'SampleFile'

                                    excelTemplateAadhar([paidExcelHeaders], fileName)
                                }} > <EXECEL_ICON size={25} className="text-success" /><span className="mt-4 mx-2">Download Excel Template</span></Button>
                        </Col>
                    </Row>
                    <Row className='mt-3 d-flex justify-content-start align-items-center py-2'>
                        <Col xs={12} sm={12} md={2} lg={2} xl={2} xxl={2}>
                            <b><u>Step-1 :- </u></b>
                        </Col> <br></br>
                        <Col xs={12} sm={12} md={3} lg={3} xl={3} xxl={3}>
                            <b>Click here to upload the files</b>
                        </Col>
                        {/* <input type="file" onChange={handleFileChange} /> 
                       <Col xs={12} sm={12} md={6} lg={6} xl={6} xxl={6}>

                            <button style={{ color: "blue", }}
                                onClick={handleUpload}
                            ><UPLOAD_ICON /><span>Upload File(s)</span></button>

                            <p style={{ color: 'red' }}><span><b>Note:</b></span> <span>***</span>Pending<span>***</span></p>
                        </Col> */}


                        <Col xs={12} sm={12} md={6} lg={6} xl={6} xxl={6} >
                                <input className="d-none" type="file" accept='.xlsx' ref={paidExcelInputRef}
                                    onChange={(e) => {
                                        if (paidExcelInputRef.current.value != "") {
                                            let fileNameSplit = paidExcelInputRef.current?.files[0]?.name?.split('.')
                                            let type = fileNameSplit[fileNameSplit?.length - 1]
                                            console.log('------> excel file type --> ', type)

                                            if (type === 'xlsx') {
                                                handleUpload()
                                                setFile(e.target.files[0]);
                                                e.target.value = ''
                                            } else {
                                                showNotification("error", "File type Must be Excel format")
                                                paidExcelInputRef.current.files = null;
                                            }
                                        } else {
                                            paidExcelInputRef.current.files = null;
                                        }
                                        console.log('------> excel file ', e.target.files[0])
                                    }}
                                />
                                
                                    <button variant='' size='large' style={{ color: "green", }}  onClick={() => { paidExcelInputRef.current?.click() }} >
                                        <EXECEL_ICON size={25} className="text-success" />&nbsp;&nbsp;Upload Files</button>
                                        <p style={{ color: 'red' }}><span><b>Note:</b></span> <span>***</span>Pending<span>***</span></p>
                        </Col>

                    </Row> <br></br>

                    <Row className=' d-flex justify-content-start align-items-center py-2'>
                        <Col xs={12} sm={12} md={2} lg={2} xl={2} xxl={2} >
                            <b><u>Step-2 :- </u></b>
                        </Col> <br></br>
                        <Col xs={12} sm={12} md={3} lg={3} xl={3} xxl={3} >
                            <b>Click here to download the files</b>
                        </Col>

                        <Col xs={12} sm={12} md={6} lg={6} xl={6} xxl={6} >
                            <div> <button onClick={handleDownload} style={{ color: "green", }}><DOWNLOAD_ICON /> <span>Download Files</span></button>
                                {fileDownloaded}
                                <p style={{ color: 'red' }} className='mb-0'><span><b>Note:</b></span> Each File Contains Maximum of 50K Records</p></div>

                        </Col>

                    </Row> <br></br>
                    <Row className=' d-flex justify-content-start align-items-center py-2'>
                        <Col xs={12} sm={12} md={2} lg={2} xl={2} xxl={2}>
                            <b><u>Step-3 :- </u></b>
                        </Col> <br></br>
                        <Col xs={12} sm={12} md={3} lg={3} xl={3} xxl={3}>
                            <b>Click here to Delete</b>
                        </Col>
                        <Col xs={12} sm={12} md={6} lg={6} xl={6} xxl={6} className='mb-3'>
                            <DeleteConfirmationPopupWithIcon2

                                component={<button size='md' style={{ color: "red", }}><DELETE_ICON className="dlb" /> <span>Delete Data</span></button>}

                                confirm={() => { resetData() }}

                            />
                            {/* <button className='btn btn-danger' onClick={() => { }}>Delete Data</button> */}

                        </Col>

                    </Row>
                </div>

            </Container >

        </>
    );
};

export default DownloanFiles;
