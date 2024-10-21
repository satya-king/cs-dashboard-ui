import { PDF_ICON } from "../CommonServices/commonFunctions";
import { Button } from "react-bootstrap";

export const schemesColumns = (getSummaryPdf, getPdf, getCombinedPdf) => [
    {
        Header: 'Sl.No',
        accessor: (originalRow, i) => <>{i + 1}</>,
    },
    {
        Header: 'Item',
        accessor: 'item',
    },
    {
        Header: 'Summary',
        accessor: 'action2',
        Cell: ({ cell: { value } }) => (
            <div className='d-flex justify-content-center align-items-center'>
                <Button variant="outline-danger" onClick={() => { getSummaryPdf(value) }}>
                    <PDF_ICON />
                </Button>
            </div>
        ),
    },
    {
        Header: 'Details',
        accessor: 'action',
        Cell: ({ cell: { value } }) => (
            <div className='d-flex justify-content-center align-items-center'>
                <Button variant="outline-danger" onClick={() => { getPdf(value) }}>
                    <PDF_ICON />
                </Button>
            </div>
        ),
    },
    {
        Header: 'Both',
        accessor: 'action3',
        Cell: ({ cell: { value } }) => (
            <div className='d-flex justify-content-center align-items-center'>
                <Button variant="outline-danger" onClick={() => { getCombinedPdf(value) }}>
                    <PDF_ICON />
                </Button>
            </div>
        ),
    },
];
