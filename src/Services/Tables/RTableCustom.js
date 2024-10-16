import React from "react";
import { useGlobalFilter, usePagination, useRowSelect, useSortBy, useTable } from 'react-table';
import { useExportData } from 'react-table-plugins';
import XLSX from "xlsx";
import { EXECEL_ICON, FIRST_ICON, LAST_ICON } from "../CommonServices/commonFunctions";
import { Button, Col, Row } from "react-bootstrap";
// import '../../Styles/rtableCustomStyle.css';

function RTableCustom({ columns, data, skipReset, hiddenColumns, isFooter, fileName, sheetName, tableBorder }) {


    const {
        getTableProps,
        getTableBodyProps,
        headerGroups,
        footerGroups,
        prepareRow,
        setGlobalFilter,
        page, // Instead of using 'rows', we'll use page,
        // which has only the rows for the active page
        exportData,
        // The rest of these things are super handy, too ;)
        canPreviousPage,
        canNextPage,
        pageOptions,
        pageCount,
        gotoPage,
        nextPage,
        previousPage,
        setPageSize,
        state: { pageIndex, pageSize, globalFilter },
    } = useTable({
        columns,
        data,
        getExportFileBlob,
        //autoResetPage: !skipReset,
        // autoResetSelectedRows: !skipReset,
        //autoResetGlobalFilter: ,
        autoResetPage: false,
        autoResetSelectedRows: false,
        autoResetGlobalFilter: !skipReset,
        initialState: { hiddenColumns: (hiddenColumns || []) }
    },
        useGlobalFilter,
        useSortBy,// hook for sorting
        usePagination,
        useExportData,
        useRowSelect);



    function getExportFileBlob({ columns, data, fileType }) {


        if (fileType === "xlsx") {
            // XLSX example

            const header = columns.filter((c) => c.Header != 'Action').map((c) => c.exportValue);
            const compatibleData = data.map((row) => {
                const obj = {};
                header.forEach((col, index) => {
                    obj[col] = row[index];
                });
                return obj;
            });

            let wb = XLSX.utils.book_new();
            let ws1 = XLSX.utils.json_to_sheet(compatibleData, { header });
            XLSX.utils.book_append_sheet(wb, ws1, sheetName);
            XLSX.writeFile(wb, `${fileName || 'Data'}.xlsx`);
        }
        return false;
    }



    return (
        <>
            <Row className="m-2">
                <Col xs={12} sm={12} md={10} lg={10} xl={10} xxl={10}>
                    <input
                        type="text"
                        className="w-100 customSerachbar"
                        placeholder="Search your record by keyword......"
                        value={globalFilter || ""}
                        onChange={e => setGlobalFilter(e.target.value)}
                        style={{ backgroundColor: 'white', borderColor: 'lightblue', border: '1px solid lightblue' }}
                    />
                </Col>
                <Col xs={12} sm={12} md={2} lg={2} xl={2} xxl={2}>
                    <Button style={{ border: '1px solid #dee2e6', background: '#198754', color: '#fff', float: 'right' }} class="btn btn export mr-1"
                        onClick={() => {
                            exportData("xlsx", true);
                        }}
                    >
                        {'Export'} <EXECEL_ICON />
                    </Button>{' '}
                </Col>
            </Row>
            <Row className="m-2 mb-4">
                <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                    <div style={{ overflowX: 'auto', maxHeight: '500px', position: "relative", transform: "translate(0px, 0px)" }}>
                        <table className={"table table-striped table-bordered table-hover border-2"} style={{ border: tableBorder }} {...getTableProps()} >
                            <thead className="sticky-header" style={{ position: "sticky", zIndex: "1" }}>
                                {/* <table className={"table table-striped table-bordered table-hover border-2"} style={{ border: tableBorder }} {...getTableProps()} >
                                    <thead> */}
                                {headerGroups.map((headerGroup) => (
                                    <tr {...headerGroup.getHeaderGroupProps()}>
                                        {headerGroup.headers.map((column, index) => (
                                            <th {...column.getHeaderProps()} className={index <= 1 ? `sticky-column-${index + 1}` : ''}>
                                                {column.render("Header")}
                                            </th>

                                        ))}
                                    </tr>
                                ))}
                            </thead>
                            <tbody {...getTableBodyProps()} >
                                {page.map((row, i) => {
                                    prepareRow(row);
                                    return (
                                        <tr {...row.getRowProps()}>
                                            {row.cells.map((cell, index) => {
                                                return (
                                                    <td {...cell.getCellProps()} className={index <= 1 ? `sticky-column-${index + 1}` : ''}>
                                                        {cell.render("Cell")}
                                                    </td>
                                                );
                                            })}
                                        </tr>
                                    );
                                })}
                            </tbody>
                            {isFooter &&
                                <tfoot className="sticky-footer" style={{ border: tableBorder }}>
                                    {footerGroups?.map(group => (
                                        <tr {...group?.getFooterGroupProps()}>
                                            {group?.headers?.map((column, index) => (
                                                <td {...column?.getFooterProps()} className={index <= 1 ? `sticky-column-${index + 1}` : ''}>
                                                    {column?.render('Footer')}
                                                </td>
                                            ))}
                                        </tr>
                                    ))}
                                </tfoot>}

                        </table>
                    </div>

                    <ul className="pagination" style={{ float: 'right', cursor: 'pointer', marginTop: '2em' }}>
                        <li className="page-item" onClick={() => gotoPage(0)} disabled={!canPreviousPage}>
                            <a className="page-link"><FIRST_ICON /></a>
                        </li>
                        <li className="page-item" onClick={() => previousPage()} disabled={!canPreviousPage}>
                            <a className="page-link">Previous</a>
                        </li>
                        <li className="page-item" onClick={() => nextPage()} disabled={!canNextPage}>
                            <a className="page-link">Next</a>
                        </li>
                        <li className="page-item" onClick={() => gotoPage(pageCount - 1)} disabled={!canNextPage}>
                            <a className="page-link"><LAST_ICON /></a>
                        </li>
                        <li>
                            <a className="page-link">
                                Page{' '}
                                <strong>
                                    {pageIndex + 1} of {pageOptions?.length}
                                </strong>{' '}
                            </a>
                        </li>

                        <select
                            className="form-control"
                            value={pageSize}
                            onChange={e => {
                                setPageSize(Number(e.target.value))
                            }}
                            style={{ width: '100px', height: '35px', cursor: 'pointer' }}
                        >
                            {[10, 20, 30, 40, 50, 100].map(pagesize => (
                                <option key={pagesize} value={pagesize}>
                                    Show {pagesize}
                                </option>
                            ))}
                        </select>
                    </ul>

                </Col>
            </Row>
        </>

    );
}

export default RTableCustom;