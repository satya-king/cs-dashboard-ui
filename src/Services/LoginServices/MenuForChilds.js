import React, { useEffect } from 'react';
import { Col, Container, Row } from 'react-bootstrap';
import { BiArrowFromLeft } from 'react-icons/bi';
import { FiSettings } from 'react-icons/fi';
import { useHistory, useLocation } from 'react-router-dom';
import FormHeader from '../../Components/Header/FormHeader';
import StickyRowTopStrip from '../../Components/utils/StickyRowTopStrip';
import '../../Assets/Styles/Sidebar.css';
import '../../Assets/Styles/LandingPage.css';

const MenuForFinalChilds = () => {
    const history = useHistory();
    const location = useLocation();

    useEffect(() => {
        console.log("INsid echild menu ");
        let child = location?.state?.childs;
        let parentItem = location?.state?.parentItem;

        console.log("parent item == ", parentItem);
        console.log("child item == ", child);
    }, [location]);

    let child = location?.state?.childs;
    let parentItem = location?.state?.parentItem;

    const onClickTile = (serviceUrl) => {
        history.push('/' + serviceUrl);
    };

    return (
        <>
            <FormHeader formHeading="" />

            <Container className="outer-page-content-container-big-large-withoutstyle">
                <Row className='mb-3'>
                    <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12} className="page-titlespacing">
                        <div className="inner-herbpage-service-title-menu">
                            <h1>{parentItem?.serviceName}</h1>
                        </div>
                    </Col>
                </Row>
            </Container>

            <Container className="outer-page-content-container">
                <StickyRowTopStrip />
                {child?.filter(item => item?.parentId === parentItem?.serviceId).length > 0 ? (
                    <Row className='mb-3 d-flex align-items-center'>
                        {child
                            ?.filter(item => item?.parentId === parentItem?.serviceId)
                            ?.sort((a, b) => a?.displayOrder - b?.displayOrder)
                            ?.map((item, index) => (
                                <Col key={index} xs={12} sm={6} md={3} lg={3} xl={3}>
                                    <div className="cards_l card1 bg-white mb-4">
                                        <div className="cards-body_l">
                                            <a onClick={() => onClickTile(item?.serviceUrl)}>
                                                <div className="go-corner">
                                                    <div className="go-arrow">
                                                        <BiArrowFromLeft className="cardico icon-size-header2" />
                                                    </div>
                                                </div>
                                                <h5 className="cards_title float-start">{item?.serviceName}</h5>
                                            </a>
                                        </div>
                                    </div>
                                </Col>
                            ))}
                    </Row>
                ) : (
                    <Row>
                        <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12} className='d-flex align-items-center justify-content-center'>
                            <h1 style={{ fontSize: '3rem', color: "lightgray" }}>This Page is Under Construction.....</h1>
                        </Col>
                        <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12} className='d-flex align-items-center justify-content-center'>
                            <div className='p-3'><FiSettings style={{ fontSize: '4rem', color: "lightgray" }} size={400} className='animated-icon' /></div>
                        </Col>
                    </Row>
                )}
            </Container>
        </>
    );
};

export default MenuForFinalChilds;
