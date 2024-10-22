

// import React from 'react';
// import { Sidebar, Menu, MenuItem, useProSidebar } from 'react-pro-sidebar';
// import { ProSidebarProvider } from 'react-pro-sidebar';

// function SideBarMenu() {
//     const { collapseSidebar } = useProSidebar();
//     return (
//         <ProSidebarProvider>
//             <div style={{ display: 'flex', height: '100%' }}>
//                 <Sidebar>
//                     <Menu>
//                         <MenuItem> Documentation</MenuItem>
//                         <MenuItem> Calendar</MenuItem>
//                         <MenuItem> E-commerce</MenuItem>
//                     </Menu>
//                 </Sidebar>
//                 <main>
//                     <button onClick={() => collapseSidebar()}>Collapse</button>
//                 </main>
//             </div>
//         </ProSidebarProvider>
//     );
// }

// export default SideBarMenu;










// import React from 'react';

import { Sidebar, Menu, MenuItem, SubMenu, useProSidebar } from 'react-pro-sidebar';
import { TbArrowsExchange, TbReportSearch } from 'react-icons/tb';
// import Header from './Header';
import { MdOutlineEventNote, MdSpaceDashboard } from "react-icons/md";
import { GrServices } from "react-icons/gr";
// import { IoPersonCircle } from "react-icons/io5";
// import { FaGraduationCap } from 'react-icons/fa6';
// import { useNavigate } from 'react-router-dom';
// import { GiTeacher } from "react-icons/gi";
// import { useState } from 'react';
import { FaPrint, FaRegListAlt } from 'react-icons/fa';

import { Tooltip, OverlayTrigger } from "react-bootstrap";
import MenuForFinalChilds from './MenuForChilds';
import FormHeader from '../../Components/Header/FormHeader';
import Header from '../../Components/Header/Header';
import masterService from '../CommonServices/masterService';



import React, { useEffect, useState } from 'react';
import { FiMenu } from 'react-icons/fi';
import { MdClose } from 'react-icons/md';
import { useHistory } from "react-router-dom";




import { Switch } from 'react-router-dom'
import { ToastContainer } from 'react-toastify'
import ChildRoutes from '../../Components/utils/routes/ChildRoutes'







// import { Tooltip } from 'react-tooltip';

// import 'react-tooltip/dist/react-tooltip.css'
// import 'dist/react-tooltip.css'; // Import the default styles

// const SideBarMenu = ({ ChildForm }) => {
const SideBarMenu = ({ AdminRoute }) => {
    const [service, setService] = useState()
    const { collapseSidebar } = useProSidebar();
    // const navigate = useNavigate();
    const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false); // State to track sidebar collapse

    const toggleSidebar = () => {
        collapseSidebar(); // Call the method to collapse the sidebar
        setIsSidebarCollapsed(!isSidebarCollapsed); // Toggle the state
    };
    const [showColor, setColor] = useState('')
    function toggleColor() {
        setColor('#5D6571')
    }

    function LinkWithTooltip({ id, children, href, tooltip }) {
        return (
            <OverlayTrigger
                overlay={<Tooltip id={id}>{tooltip}</Tooltip>}
                placement="right"
                delayShow={300}
                delayHide={150}
            >
                <a href={href}>{children}</a>
            </OverlayTrigger>
        );
    }






    const [menuItems, setMenuItems] = useState([]);
    const history = useHistory();

    useEffect(() => {
        fetchMenuItems();
    }, []);
    const fetchMenuItems = async () => {
        try {
            let userSerialNo = localStorage?.getItem("userSerialNo");
            const res = await masterService.getRoleMapTiles(userSerialNo);
            setMenuItems(res?.data || []);
        } catch (error) {
            console.error("Error fetching menu items:", error);
        }
    };

    // const toggleSidebar = () => {
    //     setIsOpen(!isOpen);
    // };

    const handleItemClick = (parentItem) => {
        const childItems = menuItems?.filter(item => item?.parentId === parentItem?.serviceId);
        console.log("childItems === ", childItems);
        console.log("parentItem === ", parentItem);
        history.push({
            pathname: '/MenuForFinalChilds',
            state: { childs: childItems, parentItem: parentItem }
        });
    };

    const Redirect = (type) => {
        if (type == "service") {
            history.push("/MenuForFinalChilds")
        }
    }


    return (
        <>
            <Header />
            {/* <FormHeader /> */}
            <div style={{ display: 'flex', paddingTop: "70px" }}>
                <Sidebar defaultCollapsed={false} className='side-bar'>
                    <Menu className='nav-bar-nyay'>
                        <button variant="dark" className='arrows-button btn  rounded-0' onClick={toggleSidebar} style={{ width: '100%' }} >
                            <TbArrowsExchange className="arrow-icons" /></button>
                        {/* <LinkWithTooltip tooltip="Application" placement="right" className="d-none">
                            <SubMenu label={(<> <MdSpaceDashboard size={23} /> &nbsp;Application </>)}
                                className='menu-high-button' >
                                {/* <SubMenu label={(<> <MdSpaceDashboard size={23} /> &nbsp;Application </>)}
                                    onClick={() => { navigate('/ProfileDetailsWay', { state: { currentStep: 1 } }) }} className='menu-high-button'  > *
                                    <Tooltip anchorSelect=".my-anchor-element" place="top">Hello world!</Tooltip>
                                    <MenuItem component={<a href="#" ></a>}>Demo</MenuItem>
                                    <MenuItem component={<a href="#" ></a>}>Demo 1</MenuItem>
                                    <MenuItem component={<a href="#" ></a>}>Demo 2</MenuItem>
                                    <MenuItem component={<a href="#" ></a>}>Demo 3</MenuItem>
                                    <MenuItem component={<a href="#" onClick={() => { showTranslate() }}></a>}>Demo 4</MenuItem>
                                    <MenuItem component={<a href="#" onClick={() => { showTranslate() }}></a>}>Demo 5</MenuItem>
                                </SubMenu>
                </LinkWithTooltip> */}

                        {/* <MenuItem className='text-white' onClick={() => { navigate('/ProfileDetailsWay', { state: { currentStep: 1 } }) }}><IoPersonCircle size={23} /> Profile </MenuItem>
            <MenuItem className='text-white' style={{ background: showColor }} onClick={() => { navigate('/ProfileDetailsWay', { state: { currentStep: 2 } }) }}><FaGraduationCap /> Academic Qualifications</MenuItem>
            <MenuItem className='text-white' onClick={() => { navigate('/ProfileDetailsWay', { state: { currentStep: 3 } }) }}><GiTeacher />  Posts</MenuItem> */}

                        {/* <LinkWithTooltip tooltip="Services" placement="right">
                            <MenuItem className='' onClick={() => Redirect("service")} >&nbsp;<FaPrint /> &nbsp;Services </MenuItem>
                        </LinkWithTooltip>
                        <LinkWithTooltip tooltip="Reports" placement="right">
                            <MenuItem className='' >&nbsp;<FaPrint /> &nbsp;Reports </MenuItem>
                        </LinkWithTooltip>
                        <LinkWithTooltip tooltip="Masters" placement="right">
                            <MenuItem className='' >&nbsp;<FaPrint /> &nbsp;Masters </MenuItem>
                        </LinkWithTooltip>
                        <LinkWithTooltip tooltip="Dashboard" placement="right">
                            <MenuItem className='' >&nbsp;<FaPrint /> &nbsp;Dashboard </MenuItem>
                        </LinkWithTooltip> */}
                        {/* <LinkWithTooltip tooltip="Print" placement="right">
                            <MenuItem className='' >&nbsp;<FaPrint /> &nbsp;Dashboard
                            </MenuItem>
                        </LinkWithTooltip> */}
                        {menuItems
                            .filter(item => item?.parentId === 0 && item?.serviceId !== 0)
                            .sort((a, b) => a?.displayOrder - b?.displayOrder)
                            .map(item => (
                                <div className="menu-item" key={item?.id}>
                                    <ul className="submenu main-menu" onClick={() => handleItemClick(item)}>
                                        {/* <span>{item?.serviceName}  -  {console.log(item)}</span> */}
                                        <span>
                                            {item.serviceId === 13 || item.serviceId === "13" ? <GrServices className='sideIcon' /> : item.serviceId === 12 || item.serviceId === "12" ? <TbReportSearch className='sideIcon' /> : item.serviceId === 14 || item.serviceId === "14" ? <FaRegListAlt className='sideIcon' /> : item.serviceId === 6 || item.serviceId === "6" ? <MdSpaceDashboard className='sideIcon' /> : null}&nbsp;&nbsp;
                                            {item?.serviceName}
                                        </span>

                                    </ul>
                                </div>
                            ))}


                        <LinkWithTooltip tooltip="Print" placement="right"
                        // id="tooltip-1" 
                        >
                            {/* <MenuItem className='text-white' onClick={() => { navigate('/PrintApplication', { state: { currentStep: 1 } }) }}>&nbsp;<FaPrint /> &nbsp;Print </MenuItem> */}
                        </LinkWithTooltip>

                    </Menu>
                </Sidebar >
                {/* <main style={{ flex: 1, marginLeft: isSidebarCollapsed ? '10px' : '20px', transition: 'margin-left 0.3s ease' }}> */}
                <main style={{ flex: 1, marginLeft: isSidebarCollapsed ? '90px' : '250px', transition: 'margin-left 0.3s ease' }}>
                    <div>


                        <Switch>
                            <React.Suspense fallback={<p>Loading......</p>}>
                                <ChildRoutes AdminRoute={AdminRoute} />
                            </React.Suspense>
                            <ToastContainer />
                        </Switch>






                        {/* {service == "1" || service == 1 && MenuForFinalChilds} */}
                        {/* <MenuForFinalChilds /> */}
                        {/* {ChildForm} */}
                        {/* <Provider store={store}>
                            {loggedIn ? (<><RouteShield AdminRoute={AdminRoute} /> </>) : (localStorage.getItem('token') ? <><Loader /> </> : <LocalLoginPage setLoggedIn={setLoggedIn} loggedIn={loggedIn} />)}
                        </Provider> */}


                        {/* {menuItems
                            .filter(item => item?.parentId === 0 && item?.serviceId !== 0)
                            .sort((a, b) => a?.displayOrder - b?.displayOrder)
                            .map(item => (
                                <div className="menu-item" key={item?.id}>
                                    <ul className="submenu main-menu" onClick={() => handleItemClick(item)}>
                                        <span>{item?.serviceName}</span>
                                    </ul>
                                </div>
                            ))} */}
                    </div>
                </main>
            </div >
        </>
    );
}
export default SideBarMenu;

















