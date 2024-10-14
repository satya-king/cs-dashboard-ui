import { List, Popconfirm, Skeleton } from 'antd';
import { convertToRaw, EditorState } from "draft-js";
import draftToHtml from 'draftjs-to-html';
import React, { useEffect, useRef, useState } from 'react';
import { Accordion, Button, Card, Col, Row, Table } from 'react-bootstrap';
import { Editor } from "react-draft-wysiwyg";
import "react-draft-wysiwyg/dist/react-draft-wysiwyg.css";
import { BiCommentDots } from 'react-icons/bi';
import { RiUpload2Fill } from 'react-icons/ri';
import { useSelector } from 'react-redux';
import ReactToPrint from 'react-to-print';
import '../../Styles/csdash.css'
import { createMarkup } from './StyleOptionForNote';
import { DOWNLOAD_ICON, LoadDescription, NotesRemaininCharacters, showNotification, dateFormat, VIEW_ICON, REMOVE_ICON } from '../../Services/CommonServices/commonFunctions';
import masterService from '../../Services/CommonServices/masterService';




const CommonNotesAndAttachments = ({ workId, workType, subWorkType, outbox, version, checkAttachment, tsData, aggrementData, cfmsId, tileType }) => {
    const user = useSelector(state => state?.account?.user)
    const [note, setNote] = useState({ description: '', workId: '', workType: '', createdBy: '', subWorkType: '' });
    const [fileDesc, setFileDesc] = useState({ fileDescription: '' });
    const [editorState, setEditorState] = useState(() =>
        EditorState.createEmpty()
    );
    const [notesData, setNotesData] = useState([])
    const [attachmentData, setAttachmentData] = useState([])
    const [noteValid, setNoteValid] = useState(false);

    const [initLoading, setInitialLoading] = useState(true)
    const inputRef = useRef(null);
    const [textLength, setTextLength] = useState(0)
    const [type, setType] = useState('')

    const [notesAccordian, setNotesAccordian] = useState(false);
    const [fileAccordian, setFileAccordian] = useState(false);

    const componentRef = useRef();

    const handleUpload = () => {
        setFileAccordian(true)
        if (fileDesc.fileDescription != '') {
            inputRef.current?.click();
        }
        else {
            showNotification("warning", "Please enter file Description")
        }
    };
    const handleDisplayFileDetails = () => {
        if (inputRef.current.value != "") {
            let size = inputRef.current?.files[0]?.size
            if (size < 10000000) {
                submitAttachments();
            } else {
                showNotification("error", "File Must be Less than 10MB")
                inputRef.current.files = null;
            }
        } else {
            inputRef.current.files = null;
        }
    };





    useEffect(() => {
        console.log('outbox', outbox);
        let username = user?.username || '';

        setNote({ ...note, workId: String(workId), workType: 1, createdBy: localStorage?.getItem("userName"), subWorkType: 1 });
        getNotes();
        getAttachments();

        if (parseInt(workType) === 2) {
            if (parseInt(subWorkType) === 2) {
                setType('AS')
            } else {
                setType('Work Details')
            }
        } else if (parseInt(workType) === 3 && parseInt(subWorkType) === 3) {
            setType('TS')
        } else if (parseInt(workType) === 7 && parseInt(subWorkType) === 7) {
            setType('Estimate')
        } else if (parseInt(workType) === 5) {
            if (parseInt(subWorkType) === 5) {
                setType('Agreement')
            } else if (parseInt(subWorkType) === 1) {
                setType('Bank Guarantee')
            } else {
                setType('Challan')
            }
        } else if (parseInt(workType) === 12 && parseInt(subWorkType) === 12) {
            setType('Bill')
        }
    }, [])

    const getNotes = () => {

        masterService.getCommonNotes(workId, workType, subWorkType).then((res) => {
            setNotesData(res.data)
        })
    }

    const getAttachments = () => {
        masterService.getCommonAttachments(workId, workType, subWorkType).then((res) => {
            setAttachmentData(res.data)
            setInitialLoading(false)
        })
    }

    const onContentStateChange = (contentState) => {
        let textMsg = contentState?.blocks?.map(item => item?.text?.trim()).join('')
        if (textMsg.length > 0) {
            setNoteValid(true)
        } else {
            setNoteValid(false)
        }
        let length = editorState.getCurrentContent().getPlainText().length;

        const currentContent = editorState.getCurrentContent();
        const currentContentLength = currentContent.getPlainText('').length;
        setTextLength(currentContentLength)
        setNote({ ...note, description: contentState?.blocks[0] })
    }


    const onChangeFileDesc = (e) => {
        const { value } = e.target
        setFileDesc({ ...fileDesc, fileDescription: value })
    }


    const onSubmit = () => {
        setNotesAccordian(true)
        let form = { ...note };
        if (!noteValid) {
            showNotification("error", "Please enter note")
            return;
        }
        form["workId"] = workId;
        form["workType"] = workType;
        form["subWorkType"] = subWorkType;
        form["createdBy"] = localStorage?.getItem("userName") || cfmsId
        form['version'] = version || 0
        form.description = JSON.stringify(convertToRaw(editorState.getCurrentContent()))
        masterService.saveCommonNotes(form).then((res) => {
            if (res.data.status === "success") {

                setNote({ ...note, description: '' });
                setEditorState('');
                let obj = JSON.parse(res?.data?.dataMap);
                let array = [...notesData];
                array.unshift(obj)
                setNotesData(array)
            }
            else {
                showNotification("error", res.data.message)
            }

        })

    }
    const getAttachmentsData = (fileName) => {

        masterService.getAttachmentsData(fileName).then((res) => {
            if (res.data) {
                const url = window.URL.createObjectURL(new Blob([res.data], { type: "application/pdf" }));
                let tab = window.open();
                tab.location.href = url;
            }
        })
    }

    const submitAttachments = () => {

        if (inputRef.current?.files === null) {
            showNotification("error", "Please select file")
            return;
        }

        let file = inputRef.current?.files[0]

        inputRef.current.files = null;
        inputRef.current.value = "";

        let formData = new FormData();


        formData.append('fileDescription', fileDesc?.fileDescription)
        formData.append(`createdBy`, localStorage?.getItem("userName"))
        formData.append(`workType`, workType)
        formData.append(`workId`, workId)
        formData.append(`subWorkType`, subWorkType)
        formData.append(`file`, file);
        formData.append(`version`, version || 0)
        masterService.saveCommonAttachments(formData).then((res) => {
            if (res.data.status === "success") {
                setFileDesc({ ...fileDesc, fileDescription: '' })

                let obj = JSON.parse(res?.data?.dataMap);
                let array = [...attachmentData];
                array.unshift(obj)
                setAttachmentData(array)
            }
            else {
                showNotification("error", res.data.message)
            }
        })
    }

    const onClickRemoveattachment = (id, index) => {
        masterService.DeleteCommonAttachments(id).then(res => {
            if (res.data.status === 'success') {
                showNotification("success", res.data.message)
                let list = [...attachmentData];
                list.splice(index, 1);
                setAttachmentData(list)
            } else {
                showNotification("error", res.data.message)

            }
        })
    }

    const onClickRemoveNote = (id, index) => {
        masterService.DeleteCommonNotes(id).then(res => {
            if (res.data.status === 'success') {
                showNotification("success", res.data.message)
                let list = [...notesData];
                list.splice(index, 1);
                setNotesData(list)
            } else {
                showNotification("error", res.data.message)

            }
        })
    }

    const _handleBeforeInput = () => {
        const currentContent = editorState.getCurrentContent();
        const currentContentLength = currentContent.getPlainText('').length;
        setTextLength(currentContentLength)
        if (currentContentLength > 500 - 1) {
            showNotification("warning", "Notes length cannot be greater than 500 characters")
            return 'handled';
        }
    }

    const _handlePastedText = (pastedText) => {
        const currentContent = editorState.getCurrentContent();
        const currentContentLength = currentContent.getPlainText('').length;
        setTextLength(currentContentLength + pastedText.length - 0)
        if (currentContentLength + pastedText.length - 0 > 500) {
            showNotification("warning", "Notes length cannot be greater than 500 characters")
            return 'handled';
        }
    }




    return (
        <>
            {
                tileType === 'omb' ? null
                    :
                    <Row className='mb-3 mt-3'>
                        <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12} style={{ marginTop: '10px', }}>
                            {!outbox == 'outbox' ?
                                <>
                                    <div className="inner-herbpage-service-title-sub ml-2 mt-0">
                                        <h1 style={{ paddingtop: '-40px !important' }}>Upload documents:</h1>
                                    </div>
                                    <Row className='mb-3 px-1'>
                                        <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12} >
                                            <div className='input-group mb-3'>
                                                <input type="text" className='form-control' onChange={onChangeFileDesc} value={fileDesc?.fileDescription} placeholder="Enter Description for the file" />

                                                <input
                                                    ref={inputRef}
                                                    onChange={handleDisplayFileDetails}
                                                    className="d-none"
                                                    type="file"
                                                    accept='.pdf'
                                                />
                                                <button
                                                    onClick={handleUpload}
                                                    className="btn btn-outline-primary"
                                                    type="button"
                                                >
                                                    <RiUpload2Fill size="20" /> Upload
                                                </button>
                                                <Col xs={12} sm={12} md={12} lg={8} xl={8} xxl={8} >
                                                    <div className='px-2'>
                                                        <div style={{ fontSize: '14px', color: '#dc3545', fontWeight: 'bold' }}>1. Upload file in .pdf format only.</div>
                                                        <div style={{ fontSize: '14px', color: '#dc3545', fontWeight: 'bold' }}>2. File size must be below or equal to 10MB.</div>
                                                    </div>

                                                </Col>

                                            </div>
                                        </Col>
                                    </Row>
                                </> : null}

                            <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>

                                {
                                    (attachmentData.length > 0) &&
                                    <>

                                        <Accordion defaultActiveKey="0">
                                            <Accordion.Item eventKey="0">
                                                <Accordion.Header>
                                                    <div>Attachments</div>
                                                </Accordion.Header>
                                                <Accordion.Body style={{ maxHeight: '240px', overflowY: 'scroll' }}>
                                                    <Table className="table table-striped table-bordered table-hover" size="xl" >
                                                        <thead>
                                                            <tr>
                                                                <th style={{ textAlign: 'center' }}>Sl.No.  <p className='p-0 m-0'></p></th>
                                                                <th style={{ textAlign: 'left' }}>File Uploaded by  <p className='p-0 m-0'></p></th>
                                                                <th style={{ textAlign: 'left' }}>File Description  <p className='p-0 m-0'></p></th>
                                                                <th style={{ textAlign: 'center' }}>version  <p className='p-0 m-0'></p></th>
                                                                <th style={{ textAlign: 'center' }}> Date <p className='p-0 m-0'></p></th>
                                                                <th style={{ textAlign: 'center' }}>Action <p className='p-0 m-0'></p></th>
                                                            </tr>
                                                        </thead>
                                                        <tbody style={{ overflowX: 'scroll' }}>
                                                            {
                                                                attachmentData?.map((item, i) => (
                                                                    <tr key={i}>
                                                                        <td style={{ width: '8%', textAlign: 'center' }}>{i + 1}</td>
                                                                        <td style={{ width: '30%', textAlign: 'left' }}>{item?.createdByName?.split('-')[1] + " - " + item?.positionName + '-' + item?.createdBy}</td>
                                                                        <td style={{ textAlign: 'left' }}>{item?.fileDescription}</td>
                                                                        <td style={{ width: '8%', textAlign: 'center' }} >{item?.version}</td>
                                                                        <td style={{ textAlign: 'center' }}>{dateFormat(item?.createdDate)}</td>
                                                                        <td style={{ width: '10%', textAlign: 'center' }}>
                                                                            {
                                                                                [<Button size='sm' variant="outline-primary" onClick={() => getAttachmentsData(item?.fileName)}><VIEW_ICON /></Button>,
                                                                                <>
                                                                                    {
                                                                                        parseInt(cfmsId) === parseInt(item?.createdByName) ?

                                                                                            <Popconfirm
                                                                                                title={"Are you sure want to delete?"}
                                                                                                onConfirm={() => onClickRemoveattachment(item?.id, i)}
                                                                                                okText="Yes"
                                                                                                cancelText="No"
                                                                                            >
                                                                                                <Button size='sm' className='text-danger m-2' variant="outline-danger"><REMOVE_ICON /></Button>
                                                                                            </Popconfirm>
                                                                                            : null
                                                                                    }
                                                                                </>
                                                                                ]
                                                                            }
                                                                        </td>
                                                                    </tr>
                                                                ))

                                                            }
                                                        </tbody>
                                                    </Table>
                                                </Accordion.Body>
                                            </Accordion.Item>
                                        </Accordion>
                                    </>
                                }

                            </Col>

                        </Col>

                    </Row>


            }

            {/* For Notes section */}

            <Row className='mb-3'>

                <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12} style={{ marginTop: '10px', }}>
                    {!outbox &&
                        <>
                            <div className="inner-herbpage-service-title-sub ml-2 mt-0">
                                <h1 style={{ paddingtop: '-40px !important' }}> Notes {NotesRemaininCharacters(textLength)}:<span className="text-danger">*</span></h1>
                            </div>
                            <Card.Body className="border" >
                                <Card.Text>
                                    <div style={{ minHeight: '210px' }}  >
                                        <Editor
                                            editorState={editorState}
                                            onEditorStateChange={setEditorState}
                                            onContentStateChange={onContentStateChange}
                                            handleBeforeInput={_handleBeforeInput}
                                            handlePastedText={_handlePastedText}
                                            name="notes"
                                            placeholder="Enter Note Here...."
                                        />
                                    </div>

                                </Card.Text>
                            </Card.Body>

                            <Row className='mb-3'>
                                <Col xs={12} sm={12} md={8} lg={8} xl={8} xxl={8} className='mb-3'></Col>
                                <Col xs={12} sm={12} md={4} lg={4} xl={4} xxl={4} className='mb-1 text-end'>
                                    {/* <ReactToPrint
                                       
                                        content={() => componentRef.current}
                                    /> &nbsp; */}
                                    <Button variant="outline-primary" size="sm" style={{ marginTop: '15px' }} onClick={() => onSubmit()}><BiCommentDots /> Post</Button>
                                </Col>

                                {/* <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12} className='mb-3 pe-0 text-end' >
                                <hr></hr>
                                    <ReactToPrint
                                        trigger={() => {
                                            return <Button size="sm" variant="outline-success" className='ms-5' style={{ marginLeft: '20px ', marginTop: '5px' }}><DOWNLOAD_ICON size='18' />Print</Button>
                                        }}
                                        content={() => componentRef.current}
                                    /> &nbsp;
                                
                                </Col> */}


                            </Row>
                        </>}




                    <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                        {/* <div className='my-custom-scrollbar' > */}
                        {
                            (notesData.length > 0) &&
                            <>

                                <Accordion defaultActiveKey="0">
                                    <Accordion.Item eventKey="0">
                                        <Accordion.Header>
                                            <div>Notes</div>
                                        </Accordion.Header>
                                        <Accordion.Body style={{ maxHeight: '240px', overflowY: 'scroll' }}>
                                            <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12} style={{ textAlign: 'right' }}>
                                                <ReactToPrint
                                                    trigger={() => {
                                                        return <button className="btn btn-outline-primary btn-sm" ><DOWNLOAD_ICON /> </button>
                                                    }}
                                                    content={() => componentRef.current}
                                                />&nbsp;
                                            </Col>
                                            <Row>
                                                <List
                                                    loading={initLoading}
                                                    dataSource={notesData}
                                                    itemLayout="vertical"
                                                    size="large"
                                                    renderItem={(item, i) => {
                                                        let temp = notesData?.length - i
                                                        return (

                                                            <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                                                                <div>
                                                                    <div className=''>
                                                                        <b style={{ color: '#0149ed', fontSize: '18px' }} className='me-2 pt-1'>Note # {temp}</b>
                                                                        {/* <button size='sm' className='text-danger m-2' variant="outline-danger"><REMOVE_ICON /></button> */}
                                                                        {/* {JSON.stringify(parseInt(cfmsId) === parseInt(item?.createdByName))} */}
                                                                        {/* {
                                                                            parseInt(cfmsId) === parseInt(item?.createdByName) ?
                                                                                <Popconfirm
                                                                                    title={"Are you sure want to delete?"}
                                                                                    onConfirm={() => onClickRemoveNote(item?.id, i)}
                                                                                    okText="Yes"
                                                                                    cancelText="No"
                                                                                >
                                                                                    <Button size='lg' className='text-danger m-2' variant='outer-white'><REMOVE_ICON /></Button>
                                                                                </Popconfirm>
                                                                                : null
                                                                        } */}

                                                                    </div>

                                                                    <div dangerouslySetInnerHTML={createMarkup(draftToHtml(JSON.parse(item?.description)))}>
                                                                    </div>

                                                                </div>
                                                                <Row>
                                                                    <Col xs={12} sm={12} md={4} lg={4} xl={4} xxl={4}>
                                                                        <Skeleton avatar title={false} loading={item.loading} active>
                                                                            <List.Item.Meta
                                                                                description={
                                                                                    <LoadDescription
                                                                                        version={item?.version}
                                                                                        date={item?.createdDate}
                                                                                    />
                                                                                }>
                                                                            </List.Item.Meta>
                                                                        </Skeleton>
                                                                    </Col>

                                                                    <Col xs={12} sm={12} md={6} lg={6} xl={6} xxl={6} style={{ textAlign: 'right', marginInlineStart: 'auto' }} >
                                                                        <div>
                                                                            {/* {JSON.stringify(item)} */}

                                                                            <p className='p-0 m-0'>{item?.createdByName?.split('-')[1] + " - " + item?.positionName}</p>
                                                                            <p className='p-0 m-0'>{item?.createdByName?.split('-')[0]}</p>
                                                                            <p></p>
                                                                        </div>
                                                                    </Col>
                                                                </Row>

                                                                {
                                                                    notesData?.length - 1 === i ?
                                                                        null : <hr className='p-0 m-0 mb-2' />
                                                                }
                                                            </Col>
                                                        )
                                                    }}
                                                />
                                            </Row>
                                        </Accordion.Body>
                                    </Accordion.Item>
                                </Accordion>
                            </>


                        }

                    </Col>

                </Col>

            </Row>

        </>
    );
}

export default CommonNotesAndAttachments;