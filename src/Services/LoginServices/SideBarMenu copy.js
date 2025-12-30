import React, { useEffect, useState } from 'react';
import { FiMenu } from 'react-icons/fi';
import { MdClose } from 'react-icons/md';
import { useHistory } from "react-router-dom";
import FormHeader from '../../Components/Header/FormHeader';
import '../../Assets/Styles/Sidebar.css';
import masterService from '../CommonServices/masterService';

const SideBarMenu = () => {
    const [isOpen, setIsOpen] = useState(true);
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

    const toggleSidebar = () => {
        setIsOpen(!isOpen);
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

    return (
        <>
            <FormHeader />
            <div className={`sidebar ${isOpen ? 'open' : 'collapsed'}`}>
                <button onClick={toggleSidebar} className="toggle-button m-1 mt-5">
                    {isOpen ? <MdClose size={30} /> : <FiMenu size={30} />}
                </button>
                <br style={{ color: 'grey' }} />

                {menuItems
                    .filter(item => item?.parentId === 0 && item?.serviceId !== 0)
                    .sort((a, b) => a?.displayOrder - b?.displayOrder)
                    .map(item => (
                        <div className="menu-item" key={item?.id}>
                            <ul className="submenu main-menu">
                                <button
                                    type="button"
                                    style={{ border: "none", backgroundColor: "transparent" }}
                                    onClick={() => handleItemClick(item)}>
                                    {item?.serviceName}
                                </button>
                            </ul>
                        </div>
                    ))}
            </div>
        </>
    );
};

export default SideBarMenu;
