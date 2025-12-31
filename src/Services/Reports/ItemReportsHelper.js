export const numberToLetter = (num) => {
    const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const target = num % 26;
    return alphabet[target - 1]; // Adjust for zero-based index
}

export const addSerialNumber = (input, setData) => {
    let res = {}
    let index = 1;
    input.names.map(x => {
        let tempRes = []
        input.collect[x].map(y => {
            tempRes.push({
                ...y,
                slNo: index++
            })
        })
        res[x] = tempRes
    })
    setData({
        names: input.names,
        collect: res,
    })
}

export const getItem_4_ValueColumns = (elements, getDetailsData) => {
    return <>
        {
            elements.map((y, index) => <>
                <tr>
                    <td style={{ textAlign: "center" }}>
                        {index + 1}</td>
                    <td><span
                    >{y?.deptName}</span></td>
                    <td style={{ textAlign: "center" }}>
                        <button
                            className='hover-color text-center'
                            type="button"
                            style={{ border: "none", backgroundColor: "transparent" }}
                            onClick={() => {
                                getDetailsData(
                                    {
                                        cmo: null,
                                        status: [0, 1, 2, 9],
                                        deptId: y?.deptId
                                    }
                                )
                            }}>
                            {y?.completed +
                                y?.workInProgress +
                                y?.notStarted}</button>
                    </td>
                    <td style={{ textAlign: "center" }}>
                        <button className='hover-color text-center'
                            type="button"
                            style={{ border: "none", backgroundColor: "transparent" }}
                            onClick={() => {
                                getDetailsData(
                                    {
                                        cmo: null,
                                        status: [9],
                                        deptId: y?.deptId
                                    })
                            }}
                        >{y?.completed}</button></td>
                    <td style={{ textAlign: "center" }}>
                        <button className='hover-color text-center'
                            type="button"
                            style={{ border: "none", backgroundColor: "transparent" }}
                            onClick={() => {
                                getDetailsData({
                                    cmo: null,
                                    status: [1],
                                    deptId: y?.deptId
                                })
                            }}>{y?.workInProgress}</button></td>
                    <td style={{ textAlign: "center" }}><button
                        className='hover-color text-center'
                        type="button"
                        style={{ border: "none", backgroundColor: "transparent" }}
                        onClick={() => {
                            getDetailsData(
                                {
                                    cmo: null,
                                    status: [0],
                                    deptId: y?.deptId
                                })
                        }}>{y?.notStarted}
                    </button></td>
                </tr>
            </>)}


    </>
}

export const getItem_4_TotalColumns = (elements, cmoId, getDetailsData) => {
    return <>
        <td style={{
            backgroundColor: "rgb(185, 185, 189)",
            fontWeight: "bold", textAlign: "center"
        }}><button className='hover-color text-center'
            type="button"
            style={{ border: "none", backgroundColor: "transparent" }}
            onClick={() => {
                getDetailsData({
                    cmo: cmoId,
                    status: [0, 1, 2, 9],
                    deptId: null
                })
            }}>{elements.map((y, index) => (
                y?.completed +
                y?.workInProgress +
                y?.notStarted))
                .reduce((i, j) => parseFloat(i) + parseFloat(j))
                }</button></td>
        <td style={{
            backgroundColor: "rgb(185, 185, 189)",
            fontWeight: "bold", textAlign: "center"
        }}><button
            className='hover-color text-center'
            type="button"
            style={{ border: "none", backgroundColor: "transparent" }}
            onClick={() => {
                getDetailsData({
                    cmo: cmoId,
                    status: [9],
                    deptId: null
                })
            }}>{elements.map((y, index) => (y?.completed)).reduce((i, j) => parseFloat(i) + parseFloat(j))}
            </button></td>
        <td style={{
            backgroundColor: "rgb(185, 185, 189)",
            fontWeight: "bold", textAlign: "center"
        }}><button className='hover-color text-center'
            type="button"
            style={{ border: "none", backgroundColor: "transparent" }}
            onClick={() => {
                getDetailsData(
                    {
                        cmo: cmoId,
                        status: [1],
                        deptId: null
                    })
            }}>{elements.map((y, index) => (y?.workInProgress)).reduce((i, j) => parseFloat(i) + parseFloat(j))}</button></td>
        <td style={{
            backgroundColor: "rgb(185, 185, 189)", fontWeight: "bold",
            textAlign: "center"
        }}><button className='hover-color text-center'
            type="button"
            style={{ border: "none", backgroundColor: "transparent" }}
            onClick={() => {
                getDetailsData({
                    cmo: cmoId,
                    status: [0],
                    deptId: null
                })
            }}>{elements.map((y, index) => (y?.notStarted)).reduce((i, j) => parseFloat(i) + parseFloat(j))}</button></td>
    </>
}

export const getItem_4_GrandTotalsColumns = (data, getDetailsData) => {
    const elements = data?.names.map(x => data.collect[x]).reduce((i, j) => i.concat(j), [])
    return <>
        <td style={{
            backgroundColor: "rgb(185, 185, 189)", fontWeight: "bold",
            textAlign: "center"
        }}><button className='hover-color text-center'
            type="button"
            style={{ border: "none", backgroundColor: "transparent" }}
            onClick={() => {
                getDetailsData({
                    cmo: null,
                    status: [0, 1, 2, 9],

                    deptId: null
                })
            }}>{elements.map((y, index) => (
                y?.completed +
                y?.workInProgress +
                y?.notStarted))
                .reduce((i, j) => parseFloat(i) + parseFloat(j))}</button></td>
        <td style={{
            backgroundColor: "rgb(185, 185, 189)", fontWeight: "bold",
            textAlign: "center"
        }}><button className='hover-color text-center'
            type="button"
            style={{ border: "none", backgroundColor: "transparent" }}
            onClick={() => {
                getDetailsData(
                    {
                        cmo: null,
                        status: [9],

                        deptId: null
                    })
            }}
        >{elements.map((y, index) => (y?.completed)).reduce((i, j) => parseFloat(i) + parseFloat(j))
                }</button></td>
        <td style={{ backgroundColor: "rgb(185, 185, 189)", fontWeight: "bold", textAlign: "center" }}><button
            className='hover-color text-center'
            type="button"
            style={{ border: "none", backgroundColor: "transparent" }}
            onClick={() => {
                getDetailsData({
                    cmo: null,
                    status: [1],
                    deptId: null
                })
            }}>{elements.map((y, index) => (y?.workInProgress)).reduce((i, j) => parseFloat(i) + parseFloat(j))}</button></td>
        <td style={{ backgroundColor: "rgb(185, 185, 189)", fontWeight: "bold", textAlign: "center" }}><button
            type="button"
            style={{ border: "none", backgroundColor: "transparent" }}
            className='hover-color text-center' onClick={() => {
                getDetailsData({
                    cmo: null,
                    status: [0],
                    deptId: null
                })
            }}>{elements.map((y, index) => (y?.notStarted)).reduce((i, j) => parseFloat(i) + parseFloat(j))}</button></td>
    </>
}

export const getItem_4_ModalTable = (data) => {
    return <>
        <table className="table table-bordered table-hover" size="xl">
            <thead>
                <th className='p-3'>S.No.</th>
                <th className='p-3'>Details of Actionable Item</th>
                <th className='p-3'>Reference in White Paper  (Pg No.) </th>
                <th className='p-3'>Gist of the Action to be taken</th>
                <th className='p-3'>Status of Action taken</th>
                <th className='p-3'>Status Classification</th>
            </thead>
            <tbody>
                {
                    data?.names.map((x, index) => <>
                        <tr>
                            <td style={{ backgroundColor: "rgb(185, 185, 189)", fontWeight: "bold", textAlign: "left" }}
                                colSpan={6}> Annexure {index + 1} - {x} </td>
                        </tr >
                        {
                            data.collect[x].map((y, index) => <>
                                <tr>
                                    <td>{index + 1}</td>
                                    <td>{y?.actionableItem}</td>
                                    <td>Page No. {y?.refWpPgno}</td>
                                    <td>{y?.gistActionTaken}</td>
                                    <td>{y?.actionTaken}</td>
                                    <td>{y?.status}</td>
                                </tr>
                            </>)
                        }
                    </>)
                }
            </tbody>
        </table>
    </>
}

export const getItem_3_ValueColumns = (elements, getDetailsData) => {
    return <>
        {
            elements.map((y, index) => <>
                <tr>
                    <td style={{ textAlign: "center" }
                    }>{y.slNo}</td>
                    <td><span
                    >{y?.deptName}</span></td>
                    <td style={{ textAlign: "center" }
                    }><button className='hover-color text-center'
                        type="button"
                        style={{ border: "none", backgroundColor: "transparent" }}
                        onClick={() => {
                            getDetailsData(
                                {
                                    cmo: null,
                                    status: [0, 1, 2, 9],
                                    deptId: y?.deptId
                                })
                        }}>{y?.completed +
                            y?.workInProgress +
                            y?.notStarted}</button></td>
                    <td style={{ textAlign: "center" }}><button
                        className='hover-color text-center'
                        type="button"
                        style={{ border: "none", backgroundColor: "transparent" }}
                        onClick={() => {
                            getDetailsData({
                                cmo: null,
                                status: [9],
                                deptId: y?.deptId
                            })
                        }}>{y?.completed}</button></td>
                    <td style={{ textAlign: "center" }}><button
                        className='hover-color text-center'
                        type="button"
                        style={{ border: "none", backgroundColor: "transparent" }}
                        onClick={() => {
                            getDetailsData({
                                cmo: null,

                                status: [1],
                                deptId: y?.deptId
                            })
                        }}
                    >{y?.workInProgress}</button>
                    </td>
                    <td
                        style={{ textAlign: "center" }}><button
                            className='hover-color text-center'
                            type="button"
                            style={{ border: "none", backgroundColor: "transparent" }}
                            onClick={() => {
                                getDetailsData({
                                    cmo: null,
                                    status: [0],

                                    deptId: y?.deptId
                                })
                            }}>{y?.notStarted}</button>
                    </td>
                    <td style={{ textAlign: "center" }}><button
                        className='hover-color text-center'
                        type="button"
                        style={{ border: "none", backgroundColor: "transparent" }}
                        onClick={() => {
                            getDetailsData(
                                {
                                    cmo: null,
                                    status: ['Y'],
                                    deptId: y?.deptId
                                })
                        }}>{y?.schemeContinuedWithSameName}</button>
                    </td>
                    <td style={{ textAlign: "center" }}><button className='hover-color text-center'
                        type="button"
                        style={{ border: "none", backgroundColor: "transparent" }}
                        onClick={() => {
                            getDetailsData({
                                cmo: null,
                                status: ['N'],
                                deptId: y?.deptId
                            })
                        }}>{y?.continuedWithChangeOfName}
                    </button></td>
                    <td style={{ textAlign: "center" }}><button className='hover-color text-center'
                        type="button"
                        style={{ border: "none", backgroundColor: "transparent" }}
                        onClick={() => {
                            getDetailsData({
                                cmo: null,
                                status: ['X'],
                                deptId: y?.deptId
                            })
                        }}>{y?.schemeDiscontinued}</button></td>
                </tr>
            </>)
        }
    </>
}

export const getItem_3_TotalColumns = (elements, cmoId, getDetailsData) => {
    return <>
        {
            getItem_4_TotalColumns(elements, cmoId, getDetailsData)
        }
        <td style={{ backgroundColor: "rgb(185, 185, 189)", fontWeight: "bold", textAlign: "center" }}><button className='hover-color text-center'
            type="button"
            style={{ border: "none", backgroundColor: "transparent" }}
            onClick={() => {
                getDetailsData({
                    cmo: cmoId,
                    status: ['Y'],
                    deptId: null
                })
            }}>{elements.map((y, index) => (y?.schemeContinuedWithSameName)).reduce((i, j) => parseFloat(i) + parseFloat(j))}</button></td>
        <td style={{ backgroundColor: "rgb(185, 185, 189)", fontWeight: "bold", textAlign: "center" }}><button className='hover-color text-center'
            type="button"
            style={{ border: "none", backgroundColor: "transparent" }}
            onClick={() => {
                getDetailsData({
                    cmo: cmoId,
                    status: ['N'],
                    deptId: null
                })
            }}>{elements.map((y, index) => (y?.continuedWithChangeOfName)).reduce((i, j) => parseFloat(i) + parseFloat(j))}</button></td>
        <td style={{ backgroundColor: "rgb(185, 185, 189)", fontWeight: "bold", textAlign: "center" }}><button className='hover-color text-center'
            type="button"
            style={{ border: "none", backgroundColor: "transparent" }}
            onClick={() => {
                getDetailsData({
                    cmo: cmoId,
                    status: ['X'],
                    deptId: null
                })
            }}>{elements.map((y, index) => (y?.schemeDiscontinued)).reduce((i, j) => parseFloat(i) + parseFloat(j))}</button></td>

    </>
}

export const getItem_3_GrandTotalsColumns = (data, getDetailsData) => {
    const elements = data?.names.map(x => data.collect[x]).reduce((i, j) => i.concat(j), [])
    return <>
        {
            getItem_4_GrandTotalsColumns(data, getDetailsData)
        }
        <td style={{ backgroundColor: "rgb(185, 185, 189)", fontWeight: "bold", textAlign: "center" }}><button className='hover-color text-center'
            type="button"
            style={{ border: "none", backgroundColor: "transparent" }}
            onClick={() => {
                getDetailsData({
                    cmo: null,
                    status: ['Y'],
                    deptId: null
                })
            }}>{elements.map((y, index) => (y?.schemeContinuedWithSameName)).reduce((i, j) => parseFloat(i) + parseFloat(j))}</button></td>
        <td style={{ backgroundColor: "rgb(185, 185, 189)", fontWeight: "bold", textAlign: "center" }}><button className='hover-color text-center'
            type="button"
            style={{ border: "none", backgroundColor: "transparent" }}
            onClick={() => {
                getDetailsData({
                    cmo: null,
                    status: ['N'],
                    deptId: null
                })
            }}>{elements.map((y, index) => (y?.continuedWithChangeOfName)).reduce((i, j) => parseFloat(i) + parseFloat(j))}</button></td>
        <td style={{ backgroundColor: "rgb(185, 185, 189)", fontWeight: "bold", textAlign: "center" }}><button className='hover-color text-center'
            type="button"
            style={{ border: "none", backgroundColor: "transparent" }}
            onClick={() => {
                getDetailsData({
                    cmo: null,
                    status: ['X'],
                    deptId: null
                })
            }}>{elements.map((y, index) => (y?.schemeDiscontinued)).reduce((i, j) => parseFloat(i) + parseFloat(j))}</button></td>

    </>
}

export const getItem_3_ModalTable = (data) => {
    return <>
        <table className="table table-bordered table-hover" size="xl">
            <thead>
                <th className='p-3'>S.No.</th>
                <th className='p-3'>Program Name</th>
                <th className='p-3'>Start Date</th>
                <th className='p-3'>Operational cost per year</th>
                <th className='p-3'>Brief Details of Programme​</th>
                <th className='p-3'>E-File No.​</th>
                <th className='p-3'>Review Completed</th>
                <th className='p-3'>Where review Completed​</th>
            </thead>
            <tbody>
                {
                    data?.names.map((x, index) => <>
                        <tr>
                            <td style={{ backgroundColor: "rgb(185, 185, 189)", fontWeight: "bold", textAlign: "left" }}
                                colSpan={8}> {x} </td>
                        </tr >
                        {
                            data.collect[x].map((y, index) => <>
                                <tr>
                                    <td>{index + 1}</td>
                                    <td>{y?.programName}</td>
                                    <td>{y?.startDate}</td>
                                    <td>{y?.operationalCost}</td>
                                    <td>{y?.brieDetailsOfProgramme}</td>
                                    <td>{y?.efileNo}</td>
                                    <td>{y?.statusDesc}</td>
                                    <td>{y?.reviewCompletedStatus}</td>
                                </tr>
                            </>)
                        }
                    </>)
                }
            </tbody>
        </table>
    </>
}


export const getItem_5_ValueColumns = (elements, getDetailsData) => {
    return <>
        {
            elements.map((y, index) => <>
                <tr>
                    <td style={{
                        textAlign: "center"
                    }}>
                        {y?.slNo}</td>
                    <td><span
                    >{y?.deptName}</span>
                    </td>
                    <td style={{ textAlign: "center" }}><button
                        className='hover-color text-center'
                        type="button"
                        style={{ border: "none", backgroundColor: "transparent" }}
                        onClick={() => {
                            getDetailsData(
                                {
                                    cmo: null,
                                    status: [1, 2, 3],
                                    deptId: y?.deptId
                                })
                        }}>{y?.activeIssues +
                            y?.issuesOnHold +
                            y?.closedIssues}</button>
                    </td>
                    <td style={{ textAlign: "center" }}><button
                        className='hover-color text-center'
                        type="button"
                        style={{ border: "none", backgroundColor: "transparent" }}
                        onClick={() => {
                            getDetailsData(
                                {
                                    cmo: null,
                                    status: [1],
                                    deptId: y?.deptId
                                })
                        }}>{y?.activeIssues}</button>
                    </td>
                    {/* <td style={{ textAlign: "center" }}>
                        <span className='hover-color text-center'

                        onClick={() => {
                            getDetailsData({
                                cmo: null,
                                status: [2],
                                deptId: y?.deptId
                            })
                        }}>{y?.issuesOnHold}</span></td> */}
                    <td
                        style={{ textAlign: "center" }}><button
                            className='hover-color text-center'
                            type="button"
                            style={{ border: "none", backgroundColor: "transparent" }}
                            onClick={() => {
                                getDetailsData({
                                    cmo: null,
                                    status: [3],
                                    deptId: y?.deptId
                                })
                            }}>{y?.closedIssues}</button></td>
                </tr>
            </>)

        }
    </>
}

export const getItem_5_TotalColumns = (elements, cmoId, getDetailsData) => {
    return <>
        <td style={{ backgroundColor: "rgb(185, 185, 189)", fontWeight: "bold", textAlign: "center" }}><button className='hover-color text-center'
            type="button"
            style={{ border: "none", backgroundColor: "transparent" }}
            onClick={() => {
                getDetailsData({
                    cmo: cmoId,
                    status: [1, 2, 3],
                    deptId: null
                })
            }}>{elements.map((y, index) => (
                y?.activeIssues +
                y?.issuesOnHold +
                y?.closedIssues))
                .reduce((i, j) => parseFloat(i) + parseFloat(j))}</button></td>
        <td style={{ backgroundColor: "rgb(185, 185, 189)", fontWeight: "bold", textAlign: "center" }}><button className='hover-color text-center'
            type="button"
            style={{ border: "none", backgroundColor: "transparent" }}
            onClick={() => {
                getDetailsData({
                    cmo: cmoId,
                    status: [1],
                    deptId: null
                })
            }}>{elements.map((y, index) => (y?.activeIssues)).reduce((i, j) => parseFloat(i) + parseFloat(j))}</button></td>
        {/* <td style={{ backgroundColor: "rgb(185, 185, 189)", fontWeight: "bold", textAlign: "center" }}><span className='hover-color text-center' onClick={() => {
            getDetailsData({
                cmo: cmoId,
                status: [2],
                deptId: null
            })
        }}>{elements.map((y, index) => (y?.issuesOnHold)).reduce((i, j) => parseFloat(i) + parseFloat(j))}</span></td> */}
        <td style={{ backgroundColor: "rgb(185, 185, 189)", fontWeight: "bold", textAlign: "center" }}><button className='hover-color text-center'
            type="button"
            style={{ border: "none", backgroundColor: "transparent" }}
            onClick={() => {
                getDetailsData({
                    cmo: cmoId,
                    status: [3],
                    deptId: null
                })
            }}>{elements.map((y, index) => (y?.closedIssues)).reduce((i, j) => parseFloat(i) + parseFloat(j))}</button></td>
    </>
}

export const getItem_5_GrandTotalsColumns = (data, getDetailsData) => {
    const elements = data?.names.map(x => data.collect[x]).reduce((i, j) => i.concat(j), [])
    return <>
        <td style={{
            backgroundColor: "rgb(185, 185, 189)",
            fontWeight: "bold", textAlign: "center"
        }}><button
            className='hover-color text-center'
            type="button"
            style={{ border: "none", backgroundColor: "transparent" }}
            onClick={() => {
                getDetailsData({
                    cmo: null,
                    status: [1, 2, 3],

                    deptId: null
                })
            }}>{elements.map((y, index) => (
                y?.activeIssues +

                y?.issuesOnHold +
                y?.closedIssues))
                .reduce((i, j) => parseFloat(i) + parseFloat(j))
                }
            </button></td>
        <td style={{
            backgroundColor: "rgb(185, 185, 189)", fontWeight: "bold",
            textAlign: "center"
        }}><button className='hover-color text-center'
            type="button"
            style={{ border: "none", backgroundColor: "transparent" }}
            onClick={() => {
                getDetailsData(
                    {
                        cmo: null,
                        status: [1],
                        deptId: null
                    })
            }}>{elements.map((y, index) => (y?.activeIssues)).reduce((i, j) => parseFloat(i) + parseFloat(j))}</button>
        </td>
        {/* <td style={{ backgroundColor: "rgb(185, 185, 189)", fontWeight: "bold", textAlign: "center" }}><span 
        className='hover-color text-center'
         onClick={() => {
            getDetailsData(
                {
                cmo: null,
                status: [2],
                deptId: null
            })
        }}>{elements.map((y, index) => (y?.issuesOnHold)).reduce((i, j) => parseFloat(i) + parseFloat(j))}</span></td> */}
        <td style={{ backgroundColor: "rgb(185, 185, 189)", fontWeight: "bold", textAlign: "center" }}>
            <button className='hover-color text-center'
                type="button"
                style={{ border: "none", backgroundColor: "transparent" }}
                onClick={() => {
                    getDetailsData({
                        cmo: null,
                        status: [3],
                        deptId: null
                    })
                }}>{elements.map((y, index) => (y?.closedIssues)).reduce((i, j) => parseFloat(i) + parseFloat(j))
                }</button></td>
    </>
}

export const getItem_5_ModalTable = (data) => {
    return <>
        <table className="table table-bordered table-hover" size="xl">
            <thead>
                <th className='p-3'>S.No.</th>
                <th className='p-3'>Actionable Items</th>
                <th className='p-3'>Date/Do letter reference</th>
                <th className='p-3'>GoI Dept</th>
                <th className='p-3'>Status</th>
                <th className='p-3'>Category</th>
            </thead>
            <tbody>
                {
                    data?.names.map((x, index) => <>
                        <tr>
                            <td style={{ backgroundColor: "rgb(185, 185, 189)", fontWeight: "bold", textAlign: "left" }}
                                colSpan={6}>{x} </td>
                        </tr >
                        {
                            data.collect[x].map((y, index) => <>
                                <tr>
                                    <td>{index + 1}</td>
                                    <td>{y?.actionableItem}</td>
                                    <td>{y?.dateLtrRef}</td>
                                    <td>{y?.goiDept}</td>
                                    <td>{y?.statusNote}</td>
                                    <td>{y?.status}</td>
                                </tr>
                            </>)
                        }
                    </>)
                }
            </tbody>
        </table>
    </>
}
