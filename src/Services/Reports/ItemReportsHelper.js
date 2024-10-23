export const numberToLetter = (num) => {
    const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const target = num % 26;
    return alphabet[target - 1]; // Adjust for zero-based index
}


export const getItem_4_TotalColumns = (elements, cmoId, getDetailsData) => {
    return <>
        <td style={{ backgroundColor: "rgb(185, 185, 189)", fontWeight: "bold", textAlign: "center" }}><span className='hover-color text-center' onClick={() => {
            getDetailsData({
                cmo: cmoId,
                status: [0, 1, 2, 9],
                deptId: null
            })
        }}>{elements.map((y, index) => (
            y?.completed +
            y?.workInProgress +
            y?.notStarted))
            .reduce((i, j) => parseFloat(i) + parseFloat(j))}</span></td>
        <td style={{ backgroundColor: "rgb(185, 185, 189)", fontWeight: "bold", textAlign: "center" }}><span className='hover-color text-center' onClick={() => {
            getDetailsData({
                cmo: cmoId,
                status: [9],
                deptId: null
            })
        }}>{elements.map((y, index) => (y?.completed)).reduce((i, j) => parseFloat(i) + parseFloat(j))}</span></td>
        <td style={{ backgroundColor: "rgb(185, 185, 189)", fontWeight: "bold", textAlign: "center" }}><span className='hover-color text-center' onClick={() => {
            getDetailsData({
                cmo: cmoId,
                status: [1],
                deptId: null
            })
        }}>{elements.map((y, index) => (y?.workInProgress)).reduce((i, j) => parseFloat(i) + parseFloat(j))}</span></td>
        <td style={{ backgroundColor: "rgb(185, 185, 189)", fontWeight: "bold", textAlign: "center" }}><span className='hover-color text-center' onClick={() => {
            getDetailsData({
                cmo: cmoId,
                status: [0],
                deptId: null
            })
        }}>{elements.map((y, index) => (y?.notStarted)).reduce((i, j) => parseFloat(i) + parseFloat(j))}</span></td>
    </>
}

export const getItem_4_GrandTotalsColumns = (data, getDetailsData) => {
    const elements = data?.names.map(x => data.collect[x]).reduce((i, j) => i.concat(j), [])
    return <>
        <td style={{ backgroundColor: "rgb(185, 185, 189)", fontWeight: "bold", textAlign: "center" }}><span className='hover-color text-center' onClick={() => {
            getDetailsData({
                cmo: null,
                status: [0, 1, 2, 9],
                deptId: null
            })
        }}>{elements.map((y, index) => (
            y?.completed +
            y?.workInProgress +
            y?.notStarted))
            .reduce((i, j) => parseFloat(i) + parseFloat(j))}</span></td>
        <td style={{ backgroundColor: "rgb(185, 185, 189)", fontWeight: "bold", textAlign: "center" }}><span className='hover-color text-center' onClick={() => {
            getDetailsData({
                cmo: null,
                status: [9],
                deptId: null
            })
        }}>{elements.map((y, index) => (y?.completed)).reduce((i, j) => parseFloat(i) + parseFloat(j))}</span></td>
        <td style={{ backgroundColor: "rgb(185, 185, 189)", fontWeight: "bold", textAlign: "center" }}><span className='hover-color text-center' onClick={() => {
            getDetailsData({
                cmo: null,
                status: [1],
                deptId: null
            })
        }}>{elements.map((y, index) => (y?.workInProgress)).reduce((i, j) => parseFloat(i) + parseFloat(j))}</span></td>
        <td style={{ backgroundColor: "rgb(185, 185, 189)", fontWeight: "bold", textAlign: "center" }}><span className='hover-color text-center' onClick={() => {
            getDetailsData({
                cmo: null,
                status: [0],
                deptId: null
            })
        }}>{elements.map((y, index) => (y?.notStarted)).reduce((i, j) => parseFloat(i) + parseFloat(j))}</span></td>
    </>
}

export const getItem_3_TotalColumns = (elements, cmoId, getDetailsData) => {
    return <>
        {
            getItem_4_TotalColumns(elements, cmoId, getDetailsData)
        }
        <td style={{ backgroundColor: "rgb(185, 185, 189)", fontWeight: "bold", textAlign: "center" }}><span className='hover-color text-center' onClick={() => {
            getDetailsData({
                cmo: cmoId,
                status: ['Y'],
                deptId: null
            })
        }}>{elements.map((y, index) => (y?.schemeContinuedWithSameName)).reduce((i, j) => parseFloat(i) + parseFloat(j))}</span></td>
        <td style={{ backgroundColor: "rgb(185, 185, 189)", fontWeight: "bold", textAlign: "center" }}><span className='hover-color text-center' onClick={() => {
            getDetailsData({
                cmo: cmoId,
                status: ['N'],
                deptId: null
            })
        }}>{elements.map((y, index) => (y?.continuedWithChangeOfName)).reduce((i, j) => parseFloat(i) + parseFloat(j))}</span></td>
        <td style={{ backgroundColor: "rgb(185, 185, 189)", fontWeight: "bold", textAlign: "center" }}><span className='hover-color text-center' onClick={() => {
            getDetailsData({
                cmo: cmoId,
                status: ['X'],
                deptId: null
            })
        }}>{elements.map((y, index) => (y?.schemeDiscontinued)).reduce((i, j) => parseFloat(i) + parseFloat(j))}</span></td>

    </>
}

export const getItem_3_GrandTotalsColumns = (data, getDetailsData) => {
    const elements = data?.names.map(x => data.collect[x]).reduce((i, j) => i.concat(j), [])
    return <>
        {
            getItem_4_GrandTotalsColumns(data, getDetailsData)
        }
        <td style={{ backgroundColor: "rgb(185, 185, 189)", fontWeight: "bold", textAlign: "center" }}><span className='hover-color text-center' onClick={() => {
            getDetailsData({
                cmo: null,
                status: ['Y'],
                deptId: null
            })
        }}>{elements.map((y, index) => (y?.schemeContinuedWithSameName)).reduce((i, j) => parseFloat(i) + parseFloat(j))}</span></td>
        <td style={{ backgroundColor: "rgb(185, 185, 189)", fontWeight: "bold", textAlign: "center" }}><span className='hover-color text-center' onClick={() => {
            getDetailsData({
                cmo: null,
                status: ['N'],
                deptId: null
            })
        }}>{elements.map((y, index) => (y?.continuedWithChangeOfName)).reduce((i, j) => parseFloat(i) + parseFloat(j))}</span></td>
        <td style={{ backgroundColor: "rgb(185, 185, 189)", fontWeight: "bold", textAlign: "center" }}><span className='hover-color text-center' onClick={() => {
            getDetailsData({
                cmo: null,
                status: ['X'],
                deptId: null
            })
        }}>{elements.map((y, index) => (y?.schemeDiscontinued)).reduce((i, j) => parseFloat(i) + parseFloat(j))}</span></td>

    </>
}
