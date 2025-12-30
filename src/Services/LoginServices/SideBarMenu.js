import React, { useEffect, useState } from 'react';
import { OverlayTrigger, Tooltip } from "react-bootstrap";
import { FaRegListAlt, FaUserAlt } from 'react-icons/fa';
import { GrServices } from "react-icons/gr";
import { MdSpaceDashboard } from "react-icons/md";
import { TbArrowsExchange, TbReportSearch } from 'react-icons/tb';
import { Menu, Sidebar, useProSidebar } from 'react-pro-sidebar';
import { Switch, useHistory } from "react-router-dom";
import { ToastContainer } from 'react-toastify';
import '../../Assets/Styles/tooltip.css';
import Header from '../../Components/Header/Header';
import ChildRoutes from '../../Components/utils/routes/ChildRoutes';
import masterService from '../CommonServices/masterService';





const SideBarMenu = ({ AdminRoute }) => {
    const [service, setService] = useState()
    const { collapseSidebar } = useProSidebar();

    const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(true); // State to track sidebar collapse

    const toggleSidebar = () => {
        collapseSidebar(); // Call the method to collapse the sidebar
        setIsSidebarCollapsed(!isSidebarCollapsed); // Toggle the state
    };

    const [showColor, setColor] = useState('')
    function toggleColor() {
        setColor('#5D6571')
    }

    // function LinkWithTooltip({ id, children, href, tooltip }) {
    //     return (
    //         <OverlayTrigger
    //             overlay={<Tooltip id={id}>{tooltip}</Tooltip>}
    //             placement="right"
    //             delayShow={300}
    //             delayHide={150}
    //         >
    //             <a href={href}>{children}</a>
    //         </OverlayTrigger>
    //     );
    // }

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
            // Consider showing a toast notification here
        }
    };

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

    // const iconMap = {
    //     6: <MdSpaceDashboard className='sideIcon' />,
    //     12: <TbReportSearch className='sideIcon' />,
    //     13: <GrServices className='sideIcon' />,
    //     14: <FaRegListAlt className='sideIcon' />
    // };

    const iconMap = {
        2: FaUserAlt,
        6: MdSpaceDashboard,
        12: TbReportSearch,
        13: GrServices,
        14: FaRegListAlt
    };




    return (
        <>
            <Header />
            <div style={{ display: 'flex', paddingTop: "70px" }}>
                <Sidebar defaultCollapsed={true} className='side-bar'>
                    <Menu className='nav-bar-nyay'>
                        <button variant="dark" className='arrows-button btn  rounded-0' onClick={toggleSidebar} style={{ width: '100%' }} >
                            <TbArrowsExchange size={30} className="arrow-icons" /></button>

                        {menuItems
                            .filter(item => item?.parentId === 0 && item?.serviceId !== 0)
                            .sort((a, b) => a?.displayOrder - b?.displayOrder)
                            .map(item => {
                                const IconComponent = iconMap[item.serviceId]; // Get the icon component

                                return (
                                    <div className="menu-item" key={item?.id}>
                                        {/* Show tooltip only if sidebar is collapsed */}
                                        {isSidebarCollapsed ? (
                                            <OverlayTrigger
                                                placement="right"
                                                overlay={<Tooltip className="tooltip">{item?.serviceName}</Tooltip>}
                                            >
                                                <ul className="submenu main-menu submenu-collapsed">
                                                    <button
                                                        type="button"
                                                        style={{ border: "none", backgroundColor: "transparent" }}
                                                        onClick={() => handleItemClick(item)}>
                                                        {IconComponent ? <IconComponent className="icon-collapsed" /> : null}
                                                    </button>
                                                </ul>
                                            </OverlayTrigger>
                                        ) : (
                                            // Show service name when sidebar is expanded
                                            <ul className="submenu main-menu">
                                                <button
                                                    type="button"
                                                    style={{ border: "none", backgroundColor: "transparent" }}
                                                    onClick={() => handleItemClick(item)}>
                                                    {IconComponent ? <IconComponent className="icon-expanded" /> : null}&nbsp;&nbsp;{item?.serviceName}
                                                </button>
                                            </ul>
                                        )}
                                    </div>
                                );
                            })}




                        {/*  <LinkWithTooltip tooltip="Print" placement="right" > </LinkWithTooltip> */}

                    </Menu>
                </Sidebar>
                <main style={{ flex: 1, marginLeft: isSidebarCollapsed ? '90px' : '250px', transition: 'margin-left 0.3s ease' }}>
                    <div>
                        <Switch>
                            <React.Suspense fallback={<p>Loading......</p>}>
                                <ChildRoutes AdminRoute={AdminRoute} />
                            </React.Suspense>
                            <ToastContainer />
                        </Switch>
                    </div>
                </main>
            </div>
        </>
    );
};

export default SideBarMenu;
