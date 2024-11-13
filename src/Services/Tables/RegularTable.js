import React, { Children, useEffect } from "react";
import { useGlobalFilter, usePagination, useRowSelect, useSortBy, useTable } from 'react-table';
import { useExportData } from 'react-table-plugins';
import XLSX from "xlsx";
import { Button, Col, Row } from "react-bootstrap";
// import '../../Styles/RTableCustomVersionTwo.css'
import * as HERBUI from "react-bootstrap";
import { DOUBLE_DOWN_ICON, DOUBLE_UP_ICON, EXECEL_ICON } from "../CommonServices/commonFunctions";
import { RiFileExcel2Fill } from "react-icons/ri";


function REGTable({ children, sectionId, columns, data, skipReset, hiddenColumns, isFooter, fileName, sheetName, tableBorder, backgroundColor, hideExcel }) {
    const {
        getTableProps,
        getTableBodyProps,
        headerGroups,
        footerGroups,
        prepareRow,
        setGlobalFilter,
        page,

        exportData,

        canPreviousPage,
        canNextPage,
        pageOptions,
        pageCount,
        gotoPage,
        nextPage,
        previousPage,
        setPageSize,
        state: { pageIndex, pageSize,
            globalFilter },
    } = useTable(
        {
            columns,
            data,
            getExportFileBlob,

            autoResetPage: false,
            autoResetSelectedRows: false,
            autoResetGlobalFilter: !skipReset,
            initialState: {
                hiddenColumns:
                    (hiddenColumns || [])
            }
        },
        useGlobalFilter,
        useSortBy,
        usePagination,
        useExportData,
        useRowSelect
    );



    function getExportFileBlob({ columns, data, fileType }

    ) {


        if (fileType === "xlsx") {  // XLSX example

            const header = columns.filter((c) => c.Header != 'Action').map(
                (c) => c.exportValue);
            const compatibleData = data.map((row) => {
                const obj = {};
                header.forEach((col, index) => {
                    obj[col] = row[index];
                }
                );
                return obj;
            }
            );

            let wb = XLSX.utils.book_new();
            let ws1 = XLSX.utils.json_to_sheet(compatibleData,
                { header });
            XLSX.utils.book_append_sheet(wb, ws1,
                sheetName);
            XLSX.writeFile(wb, `${fileName || 'Data'}.xlsx`);
        }
        return false;
    }


    const array = ['S.No']
    useEffect(() => {
        setPageSize(500);
    },
        [])
    const mappedChildren = Children.map(children, child =>
        <div className="Row"> {child} </div>
    );

    return (
        <>
            <Row className="my-2">
                <Col xs={12} sm={12} md={6} lg={4} xl={4} xxl={4} >
                    <input
                        type="text"
                        className="w-100 customSerachbar form-control"
                        placeholder="Search your record by keyword....."
                        value={globalFilter || ""}
                        onChange={e => setGlobalFilter(e.target.value)}
                    />
                </Col>
                <Col xs={12} sm={12} md={6} lg={8} xl={8} xxl={8} className="d-flex justify-content-end">
                    {
                        hideExcel ? <></> : <>
                            <button className="btn btn-outline-success mr-1"
                                onClick={() => { exportData("xlsx", true); }} >
                                <RiFileExcel2Fill size={20} /> &nbsp;{'Export'}
                            </button>{' '}
                        </>
                    }
                </Col>
            </Row>

            <Row className="mb-3">
                <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12} className="daitable">
                    {/* <table className="table table-bordered table-hover" size="xl" {...getTableProps()} >
                        <thead style={{ position: "sticky", top: "64px", zIndex: "1" }}> */}

                    <table className="table table-bordered table-hover" size="xl" {...getTableProps()} >
                        <thead>
                            {headerGroups.map((headerGroup) => (
                                <tr {...headerGroup.getHeaderGroupProps()} key={headerGroup.id}>
                                    {headerGroup.headers.map((column) => (
                                        <th {...column.getHeaderProps(column.getSortByToggleProps)} key={column.id} >
                                            <div style={{ display: "flex", alignItems: "center" }}>
                                                <span>{column.render("Header")}</span>
                                                &nbsp;&nbsp;&nbsp;&nbsp;
                                                {column.canSort && (
                                                    <span className="text-right">
                                                        {column.isSorted ? (
                                                            <span> <DOUBLE_UP_ICON /> </span>) : (<span> <DOUBLE_DOWN_ICON /></span>)
                                                        }
                                                    </span>
                                                )}
                                            </div>
                                        </th>
                                    ))}
                                </tr>
                            ))}
                        </thead>

                        <tbody
                            {...getTableBodyProps()} >
                            {page.map((row, i) => {
                                prepareRow(row);
                                return (
                                    <tr {...row.getRowProps()} >
                                        {row.cells.map((cell) => {
                                            return (
                                                <td {...cell.getCellProps()} >
                                                    {cell.render("Cell")}
                                                </td>
                                            );
                                        })}
                                    </tr>
                                );
                            })}
                        </tbody>
                        {isFooter &&
                            <tfoot>
                                {footerGroups?.map(group => (
                                    <tr {...group?.getFooterGroupProps()}>
                                        {group?.headers?.map(column => (
                                            <td {...column?.getFooterProps()}>
                                                {column?.render('Footer')}</td>))}

                                    </tr>
                                ))}
                            </tfoot>
                        }

                    </table>
                </Col>
            </Row>

        </>
    );
}
export default REGTable;