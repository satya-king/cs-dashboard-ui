import React, { Children, useEffect } from "react";
import { useGlobalFilter, usePagination, useRowSelect, useSortBy, useTable } from 'react-table';
import { useExportData } from 'react-table-plugins';
import XLSX from "xlsx";
import { Button, Col, Row } from "react-bootstrap";
// import '../../Styles/RTableCustomVersionTwo.css'
import * as HERBUI from "react-bootstrap";
import { DOUBLE_DOWN_ICON, DOUBLE_UP_ICON, EXECEL_ICON } from "../CommonServices/commonFunctions";
import { RiFileExcel2Fill } from "react-icons/ri";


function REGTable({ children, sectionId, columns, data, skipReset, hiddenColumns, isFooter, fileName, sheetName, tableBorder, backgroundColor }) {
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
        initialState: { hiddenColumns: 
            (hiddenColumns || []) }
    },
        useGlobalFilter,
        useSortBy,
        usePagination,
        useExportData,
        useRowSelect
    );



    function getExportFileBlob({ columns, data, fileType }

    ) {


        if (fileType === "xlsx")
            {  // XLSX example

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
        return false;  }
  

    const array = ['S.No']
    useEffect(() => {
        setPageSize(500);
    },
     [])
    const mappedChildren = Children.map(children, child =>
        <div
         className="Row">
            {child}
        </div> );
   
    return (
        <>

            {/* <HERBUI.Row style={{ float: "right", marginBottom: "20px" }}>
                <HERBUI.Col xs={12} sm={12} md={10} lg={10} xl={10} xxl={10}>
                    <input
                        type="text"
                        className="form-control"
                        placeholder="Search..."
                        value={globalFilter || ""}
                        onChange={(e) => setGlobalFilter(e.target.value)}
                    />
                </HERBUI.Col>
                <HERBUI.Col xs={12} sm={12} md={2} lg={2} xl={2} xxl={2}>
                    <button
                        style={{
                            border: "1px solid #dee2e6",
                            background: "#198754",
                            color: "#fff",
                            float: "right",
                        }}
                        class="btn btnexport mr-1"
                        onClick={() => {
                            exportData("xlsx", true);
                        }}
                    >
                        <i class="fa fa-file-excel"></i>Export <EXECEL_ICON />
                    </button>{" "}
                </HERBUI.Col>
            </HERBUI.Row> */}


            <Row className="my-2">
                <Col xs={12} sm={12} md={6}
                 lg={4} xl={4} xxl={4}
                 >
                    <input
                        type="text"

                        className="w-100 customSerachbar form-control"
                        placeholder="Search your record by keyword....."

                        value={globalFilter || ""}
                        onChange={e => setGlobalFilter(e.target.value)}
                   
                    />
                </Col>
                <Col xs={12} sm={12} md={6} lg={8} xl={8} 
                xxl={8} className="d-flex justify-content-end">
                    <button className="btn btn-outline-success mr-1" 
                    onClick={() => { exportData("xlsx", true); }} 
                    >
                        <RiFileExcel2Fill 
                        size={20} />
                        &nbsp;{'Export'}
                    </button>{' '} </Col>
               
            </Row>

            <Row 
            className="mb-3">
                <Col xs={12} sm={12} 
                md={12} lg={12} xl={12} xxl={12}
                >
             
                    {/* <div style={{ maxHeight: "75vh", overflow: "auto", width: "100%", position: "relative", transform: "translate(0px, 0px)" }}>
                     */}
                      <div 
                      className="daitable" >
                        {/* <div className="tableFixHead"> */}
                        {/* <table
                            className={"table table-striped table-bordered table-hover"} */}
                            <table className="table table-bordered table-hover" size="xl"
                            {...getTableProps()}
                        >
                            {/* <thead className='pt-0' style={{ position: "sticky", top: "0px", zIndex: "initial" }}> */}
                            <thead style={{ position: "sticky", top: "0", zIndex: "1" }}>
                                {headerGroups.map((headerGroup) => (
                                    <tr {...headerGroup.getHeaderGroupProps()} key={headerGroup.id}>
                                        {headerGroup.headers.map((column) => (
                                            <th
                                                {...column.getHeaderProps(column.getSortByToggleProps)}
                                                key={column.id}
                                            >
                                                <div style={{ display: "flex", alignItems: "center" }}>
                                                    <span>{column.render("Header")}</span>
                                                    &nbsp;&nbsp;&nbsp;&nbsp;
                                                    {column.canSort && (
                                                        <span className="text-right">
                                                            {column.isSorted ? (
                                                                <span>
                                                                    <DOUBLE_UP_ICON />
                                                                </span>
                                                            ) : (
                                                                <span>
                                                                    <DOUBLE_DOWN_ICON />
                                                                </span>
                                                            )
                                                            }  </span>
                                                      
                                                    )} </div>
                                               
                                            </th>
                                        ))
                                        }
                                    </tr>  ))}
                              
                            </thead>
                            <tbody
                             {...getTableBodyProps()} >
                                {page.map((row, i) => {
                                    prepareRow(row);
                                    return (
                                        <tr {...row.getRowProps()}
                                        >
                                            {row.cells.map((cell) => {
                                                return (
                                                    <td {...cell.getCellProps()} >
                                                        {cell.render("Cell")}
                                                    </td>
                                                );
                                            })} </tr>
                                       
                                    );
                                })}
                            </tbody>
                            {isFooter &&
                                <tfoot>
                                    {footerGroups?.map(group => (
                                        <tr {...group?.getFooterGroupProps()}>
                                            {group?.headers?.map(column => (
                                                <td {...column?.getFooterProps()}>
                                                    {column?.render('Footer')}</td> ))}
                                           
                                        </tr>
                                    ))}
                                </tfoot>
                                }

                        </table>  </div>
                  
                </Col> </Row>
           

        </>
    );
}
export default REGTable;