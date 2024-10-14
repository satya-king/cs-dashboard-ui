import React, { useEffect, useState } from 'react'
import { Col, Row } from 'react-bootstrap'
import { Switch } from 'react-router-dom'
import { ToastContainer } from 'react-toastify'
import Loader from '../../../Services/Loader'
import ChildRoutes from './ChildRoutes'
import { useSelector } from 'react-redux'
import SideBarMenu from '../../../Services/LoginServices/SideBarMenu'


const RouteShield = ({ AdminRoute }) => {

    const userAccount = useSelector(state => state?.userAccountReducer)
    let [initialData, setInitialData] = useState(false);

    useEffect(() => {


    }, [])

    useEffect(() => {
        if (localStorage?.getItem('isSessionExist') || userAccount?.isSessionExist) {
            // setInitialData(getInitialAPIs())
        }
    }, [userAccount?.isSessionExist])
    return (
        <>

            <Row >
                <Col xs={12} sm={12} md={12} lg={2} xl={2} xxl={2}>
                    <SideBarMenu />
                </Col>
                <Col xs={12} sm={12} md={12} lg={10} xl={10} xxl={10}>
                    <Switch>
                        <React.Suspense fallback={<p>Loading......</p>}>
                            <ChildRoutes AdminRoute={AdminRoute} />
                        </React.Suspense>
                        <ToastContainer />
                    </Switch>

                </Col>
                <Loader />
            </Row>
            {/* : <SessionPosition />
            } */}


        </>
    )
}

export default RouteShield



// import React, { useEffect, useState } from 'react'
// import { Col, Row } from 'react-bootstrap'
// import { BrowserRouter as Router, Switch, Route } from 'react-router-dom'
// import { ToastContainer } from 'react-toastify'
// import Loader from '../../../Services/Loader'
// import ChildRoutes from './ChildRoutes'
// import { useSelector } from 'react-redux'
// import SideBarMenu from '../../../Services/LoginServices/SideBarMenu'

// const RouteShield = ({ AdminRoute }) => {

//     return (
//         <>

//             <Row >
//                 <Col xs={12} sm={12} md={12} lg={2} xl={2} xxl={2}>
//                     <SideBarMenu />
//                 </Col>
//                 <Col xs={12} sm={12} md={12} lg={10} xl={10} xxl={10}>
//                     <Router>
//                         <Switch>
//                             <React.Suspense fallback={<p>Loading......</p>}>
//                                 <ChildRoutes AdminRoute={AdminRoute} />
//                             </React.Suspense>
//                             <ToastContainer />
//                         </Switch>
//                     </Router>
//                 </Col>
//                 <Loader />
//             </Row>



//         </>
//     )
// }

// export default RouteShield