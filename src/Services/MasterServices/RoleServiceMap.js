import { Field, Formik } from 'formik';
import React, { useEffect, useState } from 'react';
import { Button, Col, Container, Form, Modal, Row } from 'react-bootstrap';
import { BiPlusCircle } from 'react-icons/bi';
import * as Yup from 'yup';
import FormHeader from '../../Components/Header/FormHeader';
import masterService from '../CommonServices/masterService';
import { DELETE_ICON, DeleteConfirmationPopupWithIcon, showNotification } from '../CommonServices/commonFunctions';
import REGTable from '../Tables/RegularTable';
import StickyRowTopStrip from '../../Components/utils/StickyRowTopStrip';

function RoleServiceMap() {
    const [roleId, setRoleId] = useState('')
    const [mappedServicesList, setMappedServicesList] = useState([])
    const [notMappedServices, setNotMappedServices] = useState([])
    const [showModal, setShowModal] = useState(false)
    const [roleMasterData, setRoleMasterData] = useState([])
    const [servicesData, setServicesData] = useState([])
    const [roleNameData, setRoleName] = useState('')

    const [initialValues, setInitialValues] = useState({
        isEdit: false,
        roleId: "",
        serviceId: ""
    })
    const columns = [ {
       
            id: "S.No",
            Header: () => <div style={
                { textAlign: "left" }}>S.No</div>,
            Footer: '',
            accessor: (originalRow, index) => index + 1,
            Cell: ({ cell: { value } }) => (< div style={{ textAlign: "left" }
            }>{value}</div>
        )
        },

        {
            id: "Service Id",
            Header: () => <div style={{ textAlign: "left" }}>Service Id</div>,
            Footer: '',
            accessor: (originalRow, index) => originalRow?.serviceId,
            Cell: ({ cell: { value } }) => (< div style={{ textAlign: "left" }}>
                {value}</div>
                )
        },

        {
            id: "Service Name",
            Header: () => <div style={{ textAlign: "left" }}>Service Name</div>,
            Footer: '',
            accessor: (originalRow, index) => originalRow?.serviceName,
            Cell: ({ cell: { value } }) => (< div style={
                { textAlign: "left" }}>{value}</div>
            )
        }, {

       
            id: 'Action',
            Header: () => (<div style={
                { textAlign: "left" }}>Action</div>
            ),
            accessor: (originalRow, index) =>
                <div style={{ textAlign: "left" }}>
                        <DeleteConfirmationPopupWithIcon component={<>
                            <DELETE_ICON size="20" className="text-danger" /></>} 
                            confirm={() => {
                            deleteRoleServiceMap(originalRow?.mapid)
                        }} />  </div>,
                
              
            button: true, }
       
    ]
    const getRoleMaster = () => {
        masterService.getRoleMaster().then((res) => {
            setRoleMasterData(res?.data);
        }); };
   
    const getServiceMaster = (roleId) => {
        masterService.getserviceMasterNotMapped(roleId).then((res) => {
            setServicesData(res?.data);
        });
    };

    useEffect(() => {
        getRoleMaster()
    }, [])

    const onClickAdd = (values) => {
        setInitialValues({
            ...initialValues,
            isEdit: false,
            roleId: roleId,
            serviceId: ""
        })
        setShowModal(true)
    }


    const onClickSave = (formData) => {
        masterService.saveRoleServiceMap(formData).then(res => {
            setShowModal(false);
            if (res?.data?.status === 'success') {
                showNotification('success', res?.data?.message)
                getMappedServices(roleId);
                getServiceMaster(roleId)
            }
            else  {
                showNotification("error", res?.data?.message)
            }
        })
    }

    const deleteRoleServiceMap = (id) => {
        console.log('xyz',id);
        masterService.deleteRoleServiceMap(id).then(res => {
            if (res?.data?.status === 'success') {
                showNotification('success', res?.data?.message)
                getMappedServices(roleId);
            }
            else {
                showNotification("error", res?.data?.message)
            }
        })
    }

    const getMappedServices = (id) => {
        masterService.getMappedServices(id).then(res =>
            setMappedServicesList(res.data)
        )
    }

  


    return (
        <>
            <div>
                <FormHeader formHeading=""></FormHeader>
                <Container fluid className='outer-page-content-container-big-large-withoutstyle'>
                    <Row className='mb-4'>
                        <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12} className="page-titlespacing mb-0 ">
                            <div className="inner-herbpage-service-title-menu m-0">
                                <h1 className=''>Role Service Mapping</h1>
                            </div>
                        </Col>
                    </Row>
                </Container>
                <Container className='outer-page-content-container-big-large'>
                    <StickyRowTopStrip />
                    <Row className="m-2 mt-2">
                        <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                            <p style={{ color: 'red' }}><b>Note :</b> Mapping the service(Tile/Menu) to User</p>
                        </Col>
                    </Row>
                    <Row className="m-2 mb-5 mt-2">
                        <Col xs={12} sm={12} md={6} lg={2} xl={2} xxl={2} >
                            <label className='field-label1 mb-2' htmlFor='roleId'>Role :<span className="text-danger">*</span></label>
                        </Col>
                        <Col xs={12} sm={12} md={4} lg={4} xl={4} xxl={4}  >
                            <select name='roleId' className='form-control'
                                onChange={(e) => {
                                    getMappedServices(e.target.value)
                                    setRoleId(e.target.value)
                                    let filterData = roleMasterData?.filter(item => item?.roleId == e.target.value)
                                    setRoleName(filterData[0]?.roleName)
                                    getServiceMaster(e.target.value)
                                }}
                            >
                                <option value=''>--select--</option>
                                {roleMasterData.map((item, i) => (
                                    <option key={i} value={item?.roleId} label={item?.roleName} />
                                ))}
                            </select>
                        </Col>
                        <Col xs={12} sm={12} md={6} lg={6} xl={6} xxl={6} style={{ textAlign: 'right' }} >
                            <Button size='sm' variant="primary" onClick={() => {
                                 if (roleId != '') {
                                    onClickAdd()
                                }
                                else {
                                    showNotification("error", 'Please Select Role Id')
                                }
                            }}> <BiPlusCircle />Add </Button>&nbsp;
                        </Col>
                    </Row>




                    <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                        <REGTable
                            columns={columns}
                            data={mappedServicesList}
                            pagination={true}
                            paginationPerPage="10"
                            persistTableHead={true}
                        />
                    </Col>


                </Container>

                <Modal size="xl"
                    aria-labelledby="contained-modal-title-vcenter"
                    centered
                    show={showModal}>
                    <Modal.Header>
                        <Modal.Title>{initialValues?.isEdit === true ? "Edit Service to Role" : "Add Service to Role"}</Modal.Title>
                    </Modal.Header>
                    <Modal.Body>
                        <Container>
                            <Formik initialValues={initialValues}
                                enableReinitialize={true}
                                validationSchema={Yup.object().shape({
                                    serviceId: Yup.string().nullable().required('Required'),
                                })}

                                onSubmit={(values, { resetForm }) => {
                                    onClickSave(values)
                                }}
                            >
                                {({ errors, handleSubmit, touched, values, setFieldValue, handleChange, setValues }) => (

                                    <form noValidate onSubmit={handleSubmit}
                                    >
                                        <Row className='p-4'>
                                            <Col xs={12} sm={12} md={4} lg={4} xl={4} xxl={4}>
                                                <label htmlFor='roleId'>Role :<span className="text-danger">*</span></label>
                                                <Field type="hidden" name="roleId" className="form-control" value={values?.roleId}></Field>
                                                <input type="text" className="form-control" value={roleNameData} disabled />
                                              
                                            </Col>
                                            <Col xs={12} sm={12} md={12} lg={8} 
                                            xl={8} xxl={8} className="">
                                                <label htmlFor="serviceId">Services : <span 
                                                className="text-danger"> * </span></label>
                                                <Field name="serviceId" value={values?.serviceId}>
                                                    {({ field, form }) => (
                                                        <Form.Select {...field} value={values?.serviceId} 
                                                        onChange={(e) => {
                                                            handleChange(e);
                                                        }}>
                                                            <option value="">--select--

                                                            </option>
                                                            {servicesData.map((item, i) => (
                                                                <option key={i} value={item?.serviceId} 
                                                                label={item?.serviceName}/>
                                                            ))}
                                                        </Form.Select>
                                                    )}
                                                </Field>
                                                {touched.serviceId && errors.serviceId && <small 
                                                className="text-danger form-text">{errors.serviceId}
                                                </small>}
                                            </Col>

                                        </Row>
                                        <Row className='d-flex justify-content-end'>
                                            <Col xs={12} sm={12} md={1} lg={1} xl={1}
                                             xxl={1}>
                                                <Button variant="warning" 
                                                onClick={() => setShowModal(false)} style={{ marginTop: '22px' }}>
                                                    Cancel</Button>
                                            </Col>
                                            <Col xs={12} sm={12} md={1} lg={1} xl={1} 
                                            xxl={1}>

                                                {values?.isEdit ?
                                                    <Button type="submit" variant="primary" 
                                                    style={{ marginTop: '22px' }}>Update </Button> :
                                                    <Button type="submit" variant="primary" style={
                                                        { marginTop: '22px' }}>Save
                                                         </Button>
                                                }
                                            </Col>
                                        </Row>  </form>
                                  
                                )} </Formik>
                           
                        </Container> </Modal.Body>


                   
                </Modal>
                <Row style={
                    { marginBottom: '1em' }}>

                    </Row>

            </div> </>
       
    )
}
export default RoleServiceMap
