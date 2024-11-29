import { embedDashboard } from "@superset-ui/embedded-sdk";
import { useEffect, useState } from "react";
import { Col, Container, Row } from "react-bootstrap";
import FormHeader from "../../Components/Header/FormHeader";
import masterService from "../CommonServices/masterService";
import { SUPERSET_DOMAIN_ID, SUPERSET_DOMAIN_URL } from "../CommonServices/ConfigService";

const SupersetDashboard = () => {

    const getToken = async () => {
        // const dashBoardId = "4ddbb76d-db72-4543-9bbe-0fba8d96d488";
        const dashBoardId = SUPERSET_DOMAIN_ID;        
        const token = await masterService.getSuperSetToken(dashBoardId);
        console.log("Token === ", token?.data?.token);
        // const token = "eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJ1c2VyIjp7Imxhc3RfbmFtZSI6Imxhc3RuYW1lIiwidXNlcm5hbWUiOiJiaWVfZGFzaGJvYXJkIiwiZmlyc3RfbmFtZSI6ImZpcnN0bmFtZSJ9LCJyZXNvdXJjZXMiOlt7ImlkIjoiZDdjYjM2MGQtMzVkZS00NWU4LWJkODItNWFkMzVkMWE5YjQ5IiwidHlwZSI6ImRhc2hib2FyZCJ9XSwicmxzX3J1bGVzIjpbXSwiaWF0IjoxNzA4NDM1NTE3LjE5NDcwNDUsImV4cCI6MTcwODQzNTgxNy4xOTQ3MDQ1LCJhdWQiOiJodHRwOi8vMC4wLjAuMDo4MDgwLyIsInR5cGUiOiJndWVzdCJ9.EsnvNmLdJBnPrMmx6_3-uAEmDq3LRnwNLvBC7676KWg"
        return token?.data?.token
    }

    useEffect(() => {
        const embed = async () => {
            await embedDashboard({
                // id: "4ddbb76d-db72-4543-9bbe-0fba8d96d488", // given by the Superset embedding UI
                id: SUPERSET_DOMAIN_ID, // given by the Superset embedding UI
                // supersetDomain: "http://13.233.140.177:8083/",
                supersetDomain: SUPERSET_DOMAIN_URL,
                mountPoint: document.getElementById("superset-container"), // any html element that can contain an iframe
                fetchGuestToken: () => getToken(),
                dashboardUiConfig: { // dashboard UI config: hideTitle, hideTab, hideChartControls, filters.visible, filters.expanded (optional)
                    hideTitle: true,
                    filters: {
                        expanded: true,
                    }
                },
            });
        }
        if (document.getElementById("superset-container")) {
            embed()
        }
    }, [])


    const [currentDateTime, setCurrentDateTime] = useState(new Date());
    const formatDate = (date) => {
        return date.toLocaleString('en-US', {
            month: 'long', // Full month name
            day: 'numeric',
            year: 'numeric',
            hour: 'numeric',
            minute: 'numeric',
            second: 'numeric',
            hour12: false
        });
    };

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentDateTime(new Date());
        }, 1000); // Update every second

        return () => clearInterval(timer); // Clean up the interval on component unmount
    }, []);

    return (
        <>

            {/* <div className="border" id="superset-container" style={{ marginTop: "100px" }}>
            <div id="superset"
                style={{ width: "100vw", height: "100%" }}
            ></div>
        </div> */}


            <FormHeader />
            {/* <Container fluid className='outer-page-content-container-big-large-withoutstyle'>
                <Row style={{ marginTop: "5rem" }}>
                    <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                        <div style={{ background: "#003870", color: "white" }} className="py-2">
                            <span style={{ fontSize: "1rem", marginLeft: "0.7rem" }}>Dashboard</span>
                        </div>
                    </Col>
                </Row>
            </Container> */}
            <Container fluid className='outer-page-content-container-big-large-withoutstyle'>
                <Row className=''>
                    <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12} className="page-titlespacing mb-0 pb-0 ">
                        <div className="inner-herbpage-service-title-menu m-0">
                            <h1 className=''>Dashboard</h1>
                        </div>
                    </Col>
                </Row>
            </Container>
            <Container fluid className='outer-page-content-container-big-large-withoutstyle'>
                <div className="border" id="superset-container" style={{}}>
                    <div id="superset"
                        style={{ width: "100vw", height: "100vh" }}
                    ></div>
                </div>
            </Container>
        </>

    )
}

export default SupersetDashboard;