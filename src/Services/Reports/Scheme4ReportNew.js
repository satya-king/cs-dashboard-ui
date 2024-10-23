import React, { useEffect, useRef, useState } from 'react';
import FormHeader from '../../Components/Header/FormHeader';
import StickyRowTopStrip from '../../Components/utils/StickyRowTopStrip';
import masterService from '../CommonServices/masterService';
import { Button, Col, Container, Modal, Row } from 'react-bootstrap';
import { PDF_ICON, showNotification } from '../CommonServices/commonFunctions';
import { useReactToPrint } from 'react-to-print';
import { getItem_4_GrandTotalsColumns, getItem_4_ModalTable, getItem_4_TotalColumns, getItem_4_ValueColumns, numberToLetter } from './ItemReportsHelper';
import SchemeThreeFourCoreReport from './SchemeThreeFourCoreReport';

const Scheme4ReportNew = () => {
    const [data, setData] = useState({});
    const [modalData, setModalData] = useState({});
    const [showModal, setShowModal] = useState(false);

    const getScheme4ReportByScheme = (status) => {
        if (status != null)
            masterService.getScheme4ReportByScheme(status).then(res => {
                setModalData(res.data)
            })
    }
    const getScheme4ReportByCmo = (cmo, status) => {
        if (status != null)
            masterService.getScheme4ReportByCmo(cmo, status).then(res => {
                setModalData(res.data)
            })
    }
    const getScheme4ReportByDept = (deptId, status) => {
        if (status != null)
            masterService.getScheme4ReportByDept(deptId, status).then(res => {
                setModalData(res.data)
            })
    }

    const getScheme4Report = ({ cmo, status, deptId }) => {
        if (deptId == null && cmo == null)
            getScheme4ReportByScheme(status);
        else if (deptId == null)
            getScheme4ReportByCmo(cmo, status);
        else if (cmo == null)
            getScheme4ReportByDept(deptId, status);
        else
            showNotification('error', "Unable to Fetch Data")
    }

    const getDetailsData4 = ({ cmo, status, deptId }) => {
        getScheme4Report({
            cmo: cmo,
            status: status,
            deptId: deptId
        });
        setShowModal(true)
    }

    useEffect(() => {
        masterService.get4SchemeSummary().then((res) => {
            setData(res.data)
        })
    }, [])

    return (<>

        <SchemeThreeFourCoreReport
            item={4}
            title={"Follow up action on White papers"}
            data={data}
            getTotalsFunc={getItem_4_TotalColumns}
            getGrandTotalFunc={getItem_4_GrandTotalsColumns}
            getDetailsData={getDetailsData4}
            getValuesFunc={getItem_4_ValueColumns}
            showModal={showModal}
            setShowModal={setShowModal}
            modalData={modalData}
            modalTable={getItem_4_ModalTable}
        />
    </>)

}
export default Scheme4ReportNew;