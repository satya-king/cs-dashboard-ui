import React, { useEffect, useRef, useState } from 'react';
import FormHeader from '../../Components/Header/FormHeader';
import StickyRowTopStrip from '../../Components/utils/StickyRowTopStrip';
import masterService from '../CommonServices/masterService';
import { Button, Col, Container, Modal, Row } from 'react-bootstrap';
import { PDF_ICON, showNotification } from '../CommonServices/commonFunctions';
import { useReactToPrint } from 'react-to-print';
import { getItem_3_GrandTotalsColumns, getItem_3_ModalTable, getItem_3_TotalColumns, getItem_3_ValueColumns, numberToLetter } from './ItemReportsHelper';
import SchemeThreeFourCoreReport from './SchemeThreeFourCoreReport';

const Scheme3ReportNew = () => {

    const [data, setData] = useState({});
    const [modalData, setModalData] = useState({});
    const [showModal, setShowModal] = useState(false);

    const getScheme3ReportByScheme = (status) => {
        if (status != null)
            masterService.getScheme3ReportByScheme(status).then(res => {
                setModalData(res.data)
            })
    }
    const getScheme3ReportByCmo = (cmo, status) => {
        if (status != null)
            masterService.getScheme3ReportByCmo(cmo, status).then(res => {
                setModalData(res.data)
            })
    }
    const getScheme3ReportByDept = (deptId, status) => {
        if (status != null)
            masterService.getScheme3ReportByDept(deptId, status).then(res => {
                setModalData(res.data)
            })
    }

    const getScheme3ReportBySchemeAndSchemNameStatus = (status) => {
        if (status != null)
            masterService.getScheme3ReportBySchemeAndSchemNameStatus(status).then(res => {
                setModalData(res.data)
            })
    }
    const getScheme3ReportByCmoAndSchemNameStatus = (cmo, status) => {
        if (status != null)
            masterService.getScheme3ReportByCmoAndSchemNameStatus(cmo, status).then(res => {
                setModalData(res.data)
            })
    }
    const getScheme3ReportByDeptAndSchemNameStatus = (deptId, status) => {
        if (status != null)
            masterService.getScheme3ReportByDeptAndSchemNameStatus(deptId, status).then(res => {
                setModalData(res.data)
            })
    }

    const getScheme3Report = ({ cmo, status, deptId }) => {

        if (typeof status[0] == "string") {
            if (deptId == null && cmo == null)
                getScheme3ReportBySchemeAndSchemNameStatus(status);
            else if (deptId == null)
                getScheme3ReportByCmoAndSchemNameStatus(cmo, status);
            else if (cmo == null)
                getScheme3ReportByDeptAndSchemNameStatus(deptId, status);
            else
                showNotification('error', "Unable to Fetch Data")
        } else {
            if (deptId == null && cmo == null)
                getScheme3ReportByScheme(status);
            else if (deptId == null)
                getScheme3ReportByCmo(cmo, status);
            else if (cmo == null)
                getScheme3ReportByDept(deptId, status);
            else
                showNotification('error', "Unable to Fetch Data")
        }
    }

    const getDetailsData3 = ({ cmo, status, deptId }) => {
        getScheme3Report({
            cmo: cmo,
            status: status,
            deptId: deptId
        });
        setShowModal(true)
    }
    useEffect(() => {
        masterService.get3SchemeSummary().then((res) => {
            setData(res.data)
        })
    }, [])

    return (<>

        <SchemeThreeFourCoreReport
            item={3}
            title={"Progress on review of Earlier Programmes (2019-24)"}
            data={data}
            getTotalsFunc={getItem_3_TotalColumns}
            getGrandTotalFunc={getItem_3_GrandTotalsColumns}
            getDetailsData={getDetailsData3}
            getValuesFunc={getItem_3_ValueColumns}
            showModal={showModal}
            setShowModal={setShowModal}
            modalData={modalData}
            modalTable={getItem_3_ModalTable}
        />
    </>)

}
export default Scheme3ReportNew;