import React, { useEffect, useState } from 'react';
import masterService from '../CommonServices/masterService';
import { showNotification } from '../CommonServices/commonFunctions';
import { addSerialNumber, getItem_4_GrandTotalsColumns, getItem_4_ModalTable, getItem_4_TotalColumns, getItem_4_ValueColumns, getItem_5_GrandTotalsColumns, getItem_5_ModalTable, getItem_5_TotalColumns, getItem_5_ValueColumns } from './ItemReportsHelper';
import SchemeThreeFourCoreReport from './SchemeThreeFourCoreReport';

const Scheme5Report = ({ isModal }) => {
    const [data, setData] = useState({});
    const [modalData, setModalData] = useState({});
    const [showModal, setShowModal] = useState(false);

    const getScheme5ReportByScheme = (status) => {
        if (status != null)
            masterService.getScheme5ReportByScheme(status).then(res => {
                setModalData(res.data)
            })
    }
    const getScheme5ReportByCmo = (cmo, status) => {
        if (status != null)
            masterService.getScheme5ReportByCmo(cmo, status).then(res => {
                setModalData(res.data)
            })
    }
    const getScheme5ReportByDept = (deptId, status) => {
        if (status != null)
            masterService.getScheme5ReportByDept(deptId, status).then(res => {
                setModalData(res.data)
            })
    }

    const getScheme5Report = ({ cmo, status, deptId }) => {
        if (deptId == null && cmo == null)
            getScheme5ReportByScheme(status);
        else if (deptId == null)
            getScheme5ReportByCmo(cmo, status);
        else if (cmo == null)
            getScheme5ReportByDept(deptId, status);
        else
            showNotification('error', "Unable to Fetch Data")
    }

    const getDetailsData5 = ({ cmo, status, deptId }) => {
        getScheme5Report({
            cmo: cmo,
            status: status,
            deptId: deptId
        });
        setShowModal(true)
    }

    useEffect(() => {
        masterService.get5SchemeSummary().then((res) => {
            // setData(res.data)
            addSerialNumber(res.data, setData)
        })
    }, [])

    return (<>

        <SchemeThreeFourCoreReport
            item={5}
            title={"Action Items Post visits of HCM to New Delhi"}
            data={data}
            getTotalsFunc={getItem_5_TotalColumns}
            getGrandTotalFunc={getItem_5_GrandTotalsColumns}
            getDetailsData={getDetailsData5}
            getValuesFunc={getItem_5_ValueColumns}
            showModal={showModal}
            setShowModal={setShowModal}
            modalData={modalData}
            modalTable={getItem_5_ModalTable}
            isModal={isModal}
        />
    </>)

}
export default Scheme5Report;