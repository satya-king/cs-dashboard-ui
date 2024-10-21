import { Popconfirm, Tooltip } from "antd";
import moment from "moment-timezone";
import { Button, Form } from "react-bootstrap";
import { BiRupee } from "react-icons/bi";
import { BsChevronDoubleDown, BsChevronDoubleUp, BsDownload, BsEyeFill, BsFileEarmarkPdfFill } from "react-icons/bs";
import { CgAttachment } from "react-icons/cg";
import { FaCalendarAlt, FaTrashAlt } from "react-icons/fa";
import { GiReturnArrow } from "react-icons/gi";
import { ImArrowLeft, ImFirst, ImHome3, ImLast } from "react-icons/im";
import { IoIosAddCircle, IoIosRemoveCircle, IoMdDoneAll, IoMdRefresh } from "react-icons/io";
import { MdLibraryAdd } from "react-icons/md";
import { RiArrowGoBackFill, RiEditBoxFill, RiFileExcel2Fill, RiPrinterFill, RiShareForwardFill, RiUpload2Fill } from "react-icons/ri";
import { TiThList } from "react-icons/ti";
import { ToWords } from 'to-words';
import { LiaToggleOnSolid,LiaToggleOffSolid } from "react-icons/lia"

import * as FileSaver from 'file-saver';
import XLSX from 'sheetjs-style';


// import moment from "moment-timezone";
import Swal from 'sweetalert2/dist/sweetalert2.js';
import masterService from "./masterService";
import { useSelector } from "react-redux";
// import { FILE_UPLOAD_SIZEBIG } from "./CommonComponents/commonAPIcodes";

// import { ToWords } from 'to-words';


export const PDF_ICON = (props) => <BsFileEarmarkPdfFill {...props} />;
export const ADDL_ICON = (props) => <MdLibraryAdd {...props} />;
export const EXECEL_ICON = (props) => <RiFileExcel2Fill {...props} />;
export const FIRST_ICON = (props) => <ImFirst {...props} />;
export const LAST_ICON = (props) => <ImLast {...props} />;
export const EDIT_ICON = (props) => <RiEditBoxFill {...props} />;
export const VIEW_ICON = (props) => <BsEyeFill {...props} />;
export const HOME_ICON = (props) => <ImHome3 {...props} />;
export const UPLOAD_ICON = (props) => <RiUpload2Fill {...props} />;
export const DELETE_ICON = (props) => <FaTrashAlt {...props} />;
export const BACK_ICON = (props) => <ImArrowLeft {...props} />;
export const LIST_ICON = (props) => <TiThList {...props} />;
export const ADD_ICON = (props) => <IoIosAddCircle {...props} />;
export const RUPEE_ICON = (props) => <BiRupee {...props} />;
export const DOWNLOAD_ICON = (props) => <BsDownload {...props} />
export const APR_ICON = (props) => <IoMdDoneAll {...props} />;
export const FW_ICON = (props) => <RiShareForwardFill {...props} />;
export const RETURN_ICON = (props) => <RiArrowGoBackFill {...props} />;
export const RETURNED_ICON = (props) => <GiReturnArrow {...props} />;
export const PRINT_ICON = (props) => <RiPrinterFill {...props} />;
export const REMOVE_ICON = (props) => <IoIosRemoveCircle {...props} />;
export const ATTACH_ICON = (props) => <CgAttachment {...props} />;
export const CALENDAR_ICON = (props) => <FaCalendarAlt {...props} />;
export const REFRESH_ICON = (props) => <IoMdRefresh {...props} />;
export const ENABLE_ICON = (props) => <LiaToggleOnSolid {...props} />;
export const DISABLE_ICON = (props) => <LiaToggleOffSolid  {...props} />;

export const DOUBLE_DOWN_ICON = (props) => <BsChevronDoubleDown {...props} />
export const DOUBLE_UP_ICON = (props) => <BsChevronDoubleUp  {...props} />




export const monthsList = () => {

}

export const NumberAlign = (props) => <div className="c_align" style={{ textAlign: 'right' }}>
    {amountFormat(props.value)}
</div>


export const CenterAlign = (props) => <div className="c_align" style={{ textAlign: 'center' }}>
    {props.value}
</div>
export const LeftAlign = (props) => <div className="c_align" style={{ textAlign: 'left' }}>
    {props.value}
</div>

export const LoadDescription = (props) => <>
    <span className="me-5">Version : {props?.version}</span>
    <span >Date & Time: {dateFormat(props?.date)}</span>
</>

export const NotesRemaininCharacters = (value) => {
    return <>({500 - (value || 0)})</>
}
export function roundAmount(value) {
    let amount = (parseFloat(value) || 0).toFixed(2);
    return parseFloat(amount);
}


export const showNotification = (type, message) => {
    if (type === "success") {
        Swal.fire('Success', message, 'success');
        // NotificationManager.success(message);
    } else if (type === "error") {
        Swal.fire('Error', message, 'error');
        // NotificationManager.error(message);
    } else if (type === "warning") {
        Swal.fire('Warning', message, 'warning');
        // NotificationManager.warning(message);
    } else if (type === "info") {
        Swal.fire('info', message, 'info');
        // NotificationManager.warning(message);
    }
}

// export const LoadDescription = (props) => 
// <>
//     <span>Version : {props?.version}</span>
//     <span className="float-end">Date & Time: {dateFormat(props?.date)}</span>
// </>

// export const toWords = new ToWords({
//   localeCode: 'en-IN',
//   converterOptions: {
//     currency: true,
//     ignoreDecimal: false,
//     ignoreZeroCurrency: false,
//     doNotAddOnly: false,
//   }
// });
// export function convertAmount(value) {
//     return toWords.convert((value || 0));
// }
const months = [
    {
        name: "January",
        number: 1
    },
    {
        name: "February",
        number: 2
    },
    {
        name: "March",
        number: 3
    },
    {
        name: "April",
        number: 4
    },
    {
        name: "May",
        number: 5
    },
    {
        name: "June",
        number: 6
    },
    {
        name: "July",
        number: 7
    },
    {
        name: "August",
        number: 8
    },
    {
        name: "September",
        number: 9
    },
    {
        name: "October",
        number: 10
    },
    {
        name: "November",
        number: 11
    },
    {
        name: "December",
        number: 12
    }
]

export const getMonthName = (monthNo) => {
    let monthName = ''
    months.forEach(item => {
        if (item.number === monthNo) {
            monthName = item.name
        }
    })
    return monthName;
}
export const getLast3FinancialYears = (startMonthName, endMonthName) => {
    // const startMonthName = "October";
    // const endMonthName = "September";
    return {
        last: {
            start: moment().subtract(1, 'year').month(endMonthName).endOf('month'),
            end: moment().subtract(0, 'year').month(endMonthName).endOf('month'),
            finYear: moment().subtract(1, 'year').month(endMonthName).endOf('month').year() + '-' + moment().subtract(0, 'year').month(endMonthName).endOf('month').year().toString().slice(2, 4),
        },
        previous1: {
            start: moment().subtract(2, 'year').month(startMonthName).startOf('month'),
            end: moment().subtract(1, 'year').month(endMonthName).endOf('month'),
            finYear: moment().subtract(2, 'year').month(endMonthName).endOf('month').year() + '-' + moment().subtract(1, 'year').month(endMonthName).endOf('month').year().toString().slice(2, 4),
        },
        previous2: {
            start: moment().subtract(3, 'year').month(startMonthName).startOf('month'),
            end: moment().subtract(2, 'year').month(endMonthName).endOf('month'),
            finYear: moment().subtract(3, 'year').month(endMonthName).endOf('month').year() + '-' + moment().subtract(2, 'year').month(endMonthName).endOf('month').year().toString().slice(2, 4),
        }
    };
};
export const getFYBetweenDates = (startDate) => {
    // console.log("start Date == >> ", startDate);
    var today = new Date();
    // console.log("today", today);
    let year = startDate?.split('-');
    // console.log("month", year[1]);
    var currentYear = today.getFullYear();
    var currentMonth = parseInt(today.getMonth()) + 1;
    // console.log("currentMonth", currentMonth);

    var startYear = parseInt(year[0]);
    var startMonth = parseInt(year[1]);
    var financialYears = [];
    if (startMonth <= 3) {
        startYear--;
    }
    // console.log("start year = > ", startYear);
    for (var i = startYear; i < currentYear - 1; i++) {
        var financialYear = i + "-" + (((parseInt(i) % 100) >= 0 && (parseInt(i) % 100) < 9) ? '0' + ((parseInt(i) % 100) + 1) : ((parseInt(i) % 100) == 99) ? i + 1 : (parseInt(i) % 100) + 1);
        financialYears.push(financialYear);
    }

    return financialYears;
};

export const tempgetFYBetweenDates = (startDate) => {
    // console.log("start Date == >> ", startDate);
    var today = new Date();
    // console.log("today", today);
    // let year = startDate?.split(' ');
    // console.log("month", year[1]);
    var currentYear = today.getFullYear();
    var currentMonth = parseInt(today.getMonth()) + 1;
    // console.log("currentMonth", currentMonth);

    var startYear = startDate.getFullYear();
    var startMonth = startDate.getMonth();
    var financialYears = [];
    if (startMonth <= 3) {
        startYear--;
    }
    // console.log("start year = > ", startYear);
    for (var i = startYear; i < currentYear ; i++) {
        var financialYear = i + "-" + parseInt(i+1);
        financialYears.push(financialYear);
    }

    return financialYears;
};

export const getNewFinYears = (startDate) => {
    console.log("start Date in new fin years== >> ", startDate);
    var today = new Date();
    // console.log("today date = > ", today);
    var currentYear = today.getFullYear();
    var startYear = parseInt(startDate) + 1;
    var financialYears = [];
    // console.log("start year = > ", startYear);
    for (var i = startYear; i < currentYear - 1; i++) {
        var financialYear = i + "-" + (((parseInt(i) % 100) >= 0 && (parseInt(i) % 100) < 9) ? '0' + ((parseInt(i) % 100) + 1) : ((parseInt(i) % 100) == 99) ? i + 1 : (parseInt(i) % 100) + 1);
        financialYears.push(financialYear);
    }
    if (startYear == currentYear) {
        return []
    } else {
        return financialYears;
    }

};


export const getAttachmentsData = (fileName) => {
    masterService.getAttachmentsData(fileName).then((res) => {
        if (res.data) {
            const url = window.URL.createObjectURL(new Blob([res.data], { type: "application/pdf" }));
            let tab = window.open();
            tab.location.href = url;
        }
    })
}
export const getAttachedImageData = (fileName) => {
    masterService.getAttachmentsData(fileName).then((res) => {
        if (res.data) {
            const url = window.URL.createObjectURL(new Blob([res.data], { type: "image/png,image/jpeg,image/jpg" }));
            let tab = window.open();
            tab.location.href = url;
        }
    })
}
export const CommonTooltip = (props) => { return (<Tooltip title={props?.dataTip}>{props?.value}</Tooltip>) }


export const SumAmount = (value1, value2, inputName, setFieldValue) => {
    let total = parseFloat(value1 || 0) + parseFloat(value2 || 0);
    setFieldValue(inputName, total);
}

export const amountFormatStrNoCommasAfterLakhs = (amount) => {
    amount = Math.ceil(amount)
    let amountStr = amount.toString().split("")
    let strLen = amountStr.length;
    return amountStr.reduce((i, j, index) => {
        if (amountStr.slice(index, strLen - 1).length === 6) {
            return i + ',' + j
        } else if (amountStr.slice(index, strLen - 1).length === 4) {
            return i + ',' + j
        } else if (amountStr.slice(index, strLen - 1).length === 2) {
            return i + ',' + j
        }
        else {
            return i + j
        }
    })
}

export const remaininCharacters = (count, value) => {
    return <>(Rem. Characters : {count - (value?.length || 0)})</>
}
export const DETAILS_OF_WORK_LENGTH = 500
export const MORE_DETAILS_OF_WORK_LENGTH = 2000
export function isValidRate(value) {
    if (value !== '') {
        var pattern = /^[0-9]+(?:\.)?(\d{1,2})?$/
        return pattern.test(value)
    } else {
        return true;
    }

}
export const validatedChallan = (obj) => {
    return masterService.validateChallan(obj)
}
export const validatedBill = (obj) => {
    return masterService.validateBill(obj)
}


export function amountFormat(value) {
    let amount = (parseFloat(value) || 0).toFixed(2);
    return parseFloat(amount).toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}
export function amountFormatWithoutDecimal(value) {
    let amount = (parseFloat(value) || 0).toFixed(2);
    return parseFloat(amount).toLocaleString("en-IN", { minimumFractionDigits: 0, maximumFractionDigits: 0 });
}
export function amountFormatInCrores(value) {
    let amount = ((parseFloat(value) * croreInRupee) || 0).toFixed(4);
    return parseFloat(amount).toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' Cr';
}
export function amountFormatInCroresWithoutString(value) {
    let amount = ((parseFloat(value) * croreInRupee) || 0).toFixed(4);
    return parseFloat(amount);
}


export function dateFormat(date) {
    return date ? moment(date).format("DD-MMM-YYYY  hh:mm A") : '-';
    //moment(time, "HH:mm:ss").format("hh:mm A")
}
export function dateFormatStringWithoutTimeStamp(date) {
    return date ? moment(date).format("DD-MMM-YYYY") : '-';
    //moment(time, "HH:mm:ss").format("hh:mm A")
}

export function dateFormatWithoutTime(date) {
    return date ? moment(date).format("DD-MM-YYYY") : '-';
    //return moment(date).format("DD-MM-yyyy");
}
export function dateFormatWithString(date) {
    return date ? moment(date).format("DD MMMM, YYYY") : '-';
    //return moment(date).format("DD-MM-yyyy");
}
export function getYear(date) {
    return date ? moment(date).format("YYYY") : '-';
    //return moment(date).format("DD-MM-yyyy");
}
export const SumAmount2 = (array, keyName) => {
    return array?.reduce((sum, row) => parseFloat((row[keyName]) || 0) + sum, 0)
}
export const fileToBase64 = file => new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
});

// export const FILE_UPLOAD_SIZE_MSG = `Maximum file size (${(FILE_UPLOAD_SIZEBIG / 1000) / 1000}) MB.`

export function ForwardSwal(msg, id) {
    Swal.fire({
        title: '',
        icon: 'success',
        text: msg,
        html: "<div style=color:#008000>" + msg + "</div>" + "<b>" + id + "</b>",
        focusConfirm: false,
        confirmButtonText: 'OK',
    })
}

export const amountLength = 11
export const amountLengthBig = 13
export const utrNumberLength = 25
export const challanNumLength = 10
export const minDescriptionLength = 30
export const maxDescriptionLength = 500



export function DeleteConfirmationPopupWithIcon(props) {
    return (
        <>
            <Popconfirm
                //placement="rightTop"
                title={"Are you sure want to delete?"}
                onConfirm={() => props.confirm()}
                okText="Yes"
                cancelText="No"
            >
                {props?.component} </Popconfirm>
        </>
    )
}

export async function HandleFileRead(event) {
    const file = event.target.files[0]
    const base64 = await convertBase64(file)
    console.log(base64)
    return base64;
}
export function isValidNumber(value) {
    if (value != "") {
        //var pattern = /^[1-9]\d*(\.\d+)?$/;
        var pattern = /^[1-9]+(?:)?(\d+)?$/
        return pattern.test(value);
    } else {
        return true;
    }
}
export function isValidNumberWithZero(value) {
    if (value != "") {
        //var pattern = /^[1-9]\d*(\.\d+)?$/;
        var pattern = /^[0-9]+(?:)?(\d+)?$/
        return pattern.test(value);
    } else {
        return true;
    }
}

const convertBase64 = (file) => {
    return new Promise((resolve, reject) => {
        const fileReader = new FileReader();
        fileReader.readAsDataURL(file)
        fileReader.onload = () => {
            resolve(fileReader.result);
        }
        fileReader.onerror = (error) => {
            reject(error);
        }
    })
}
export function convertAmount(value) {
    return toWords.convert((value || 0));
}

export const convertNumberToWords = (value) => numberToWords.convert((value || 0))

export function convertMonths(value) {
    // return ((value / 12 | 0) + " years and " + (value % 12 | 0)+" months");
    const years = Math.floor(value / 12);
    let yearsDur = years > 0 ? `${years} year` : '';
    yearsDur = years > 1 ? `${yearsDur}s` : yearsDur;

    const restMonths = value - years * 12;
    let monthsDur = restMonths > 0 ? `${restMonths} month` : '';
    monthsDur = restMonths > 1 ? `${monthsDur}s` : monthsDur;

    const and = years > 0 && restMonths > 0 ? ', and ' : '';

    return `${yearsDur}${and}${monthsDur}`;
}
export function convertYear(value) {
    const yearsDur = value && (value > 1 ? `${value} years` : `${value} year`);
    return `${yearsDur}`;
}
export const EMPLOYEE_DROPDOWN_LABEL = "Employee Name-Position Name-Employee ID-Position ID"

export const toWords = new ToWords({
    localeCode: 'en-IN',
    converterOptions: {
        currency: true,
        ignoreDecimal: false,
        ignoreZeroCurrency: false,
        doNotAddOnly: false,
    }
});
const numberToWords = new ToWords({
    localeCode: 'en-IN',
    converterOptions: {
        currency: false,
        ignoreDecimal: false,
        ignoreZeroCurrency: false,
        doNotAddOnly: false,
    }
});

export const CommonAmountTooltip = (props) => {
    return (
        <Tooltip title={convertAmount(props?.value)}><RUPEE_ICON />{amountFormat(props?.value)}</Tooltip>
    )
}
export const CommonAmountTooltipWithoutDecimal = (props) => {
    return (
        <Tooltip title={convertAmount(props?.value)}><RUPEE_ICON />{amountFormatStrNoCommasAfterLakhs(props?.value)}</Tooltip>
    )
}
export const CommonAmountTooltipWithoutRupee = (props) => {
    return (
        <Tooltip title={convertAmount(props?.value)} >{amountFormat(props?.value)}</Tooltip>
    )
}
export const CommonInputAmountTooltip = (props) => {
    return (
        <Tooltip title={convertAmount(props?.value)}><RUPEE_ICON /></Tooltip>
    )
}

export const CommonAmountTooltipInCrores = (props) => {
    return (
        <Tooltip title={convertNumberToWords((parseFloat(props?.value) * croreInRupee)) + ' Crores Only'} >{amountFormatInCrores(props?.value)}</Tooltip>
    )
}
export const yesOrNoArray = [{ label: "Yes", value: true }, { label: "No", value: false }]
export const croreInRupee = 0.0000001
export let frequencyTypes = [
    {
        id: 1,
        type: 'Yearly'
    },
    {
        id: 2,
        type: 'Half Yearly'
    },
    {
        id: 3,
        type: 'Quarterly'
    },
    {
        id: 4,
        type: 'Monthly'
    },
]

export const standardCharges = [
    {
        label: 'Loan Drawn',
        id: 1
    },

    // {
    //     label: 'Maintainance Charges',
    //     id: 3
    // },
    // {
    //     label: 'Overdraft Fees',
    //     id: 4
    // },
    // {
    //     label: 'Refusal Charges',
    //     id: 5
    // },
    {
        label: 'Interest Charges',
        id: 6
    },
    {
        label: 'SMS Charges',
        id: 2
    },
    // {
    //     label: 'Convinience Fee',
    //     id: 7
    // },
    {
        label: 'Penalty Charges',
        id: 8
    },
    {
        label: 'Other Charges',
        id: 9
    },
]

export const standardPayments = [
    {
        label: 'Principal',
        id: 1
    },
    {
        label: 'Interest',
        id: 2
    },
    {
        label: 'SMS Charges',
        id: 9
    },

    // {
    //     label: 'Maintainance Charges',
    //     id: 3
    // },
    // {
    //     label: 'Overdraft Fees',
    //     id: 4
    // },
    // {
    //     label: 'Refusal Charges',
    //     id: 5
    // },
    // {
    //     label: 'Interest Rate Changes',
    //     id: 6
    // },
    // {
    //     label: 'Convinience Fee',
    //     id: 7
    // },
    {
        label: 'Penalty Charges',
        id: 8
    },
    {
        label: 'Other Charges',
        id: 9
    },

]

export const MonthWithName = ({ fieldName, handleChange, values }) => {
    return (
        <Form.Select name={fieldName}
            onChange={(e) => {
                handleChange(e)
                let value = e.target.value
            }} value={values[fieldName]}>

            <option value="">--select--</option>
            <option value="Jan">Jan</option>
            <option value="Feb">Feb </option>
            <option value="March">March </option>
            <option value="April">April </option>
            <option value="May">May </option>
            <option value="June">June </option>
            <option value="July">July </option>
            <option value="Aug">Aug </option>
            <option value="Sep">Sep </option>
            <option value="Oct">Oct </option>
            <option value="Nov">Nov </option>
            <option value="Dec">Dec </option>
        </Form.Select>
    )
}


export const BACK_LINK = (props) => {
    const {
        history,
        location,
        match,
        staticContext,
        to,
        onClick,
        // ⬆ filtering out props that `button` doesn’t know what to do with.
        ...rest
    } = props
    return (
        history?.length > 0 &&
        <Button size='sm' data-tip="Go Back" variant="primary" onClick={(event) => {
            onClick && onClick(event)
            if (history.length > 1) {
                history.goBack();
            } else {
                history.push("/home");
            }

        }}><BACK_ICON /> BACK</Button>
    )
}
export function isValidFloat(value) {
    if (value != "") {
        // var input = parseFloat(value);
        // var valid = isNaN(input) ? false : true;
        // if (input <= 0) {
        //     valid = false;
        // }
        // return valid
        var pattern = /^[0-9]+(?:\.)?(\d{1,7})?$/
        // var pattern = /^(0.[1-9]|[1-9]\d*)$/
        return pattern.test(value)
    } else {
        return true;
    }
}

// export const downLoadExcel = (excelData, fileName) => {
//     const fileType = "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;charset=UTF-8";
//     const fileExtension = ".xlsx";
//     const ws = XLSX.utils.json_to_sheet(excelData);
//     const wb = { Sheets: { Loan_Repayment_Schedule : ws }, SheetNames: [fileName] };
//     const excelBuffer = XLSX.write(wb, { bookType: "xlsx", type: "array" });
//     const data = new Blob([excelBuffer], { type: fileType });
//     FileSaver.saveAs(data, fileName + fileExtension);
// }
export const excelTemplateRepaySchedule = (excelHeaders, recordData, fileName) => {
    const fileType = "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;charset=UTF-8";
    const fileExtension = ".xlsx";

    let styles = {
        font: {
            name: "Calibri",
            sz: 12,
            bold: false,
            color: { rgb: "" }
        },
        alignment: {
            wrapText: true
        },
        fill: {
            fgColor: { rgb: 'e3dac9' }
        },
        border: {
            top: { style: "thin" },
            bottom: { style: "thin" },
            left: { style: "thin" },
            right: { style: "thin" }
        }
    }
    // let aoa = [
    //     [
    //         { v: "Sl. No.", t: "s", s: styles },
    //         { v: "Due Date        (DD-MM-YYYY)", t: "s", s: styles },
    //         // { v: "Opening Balance (of outstanding Principal)  on due date", t: "s", s: styles },
    //         { v: "Principal to be repaid (on due date)", t: "s", s: styles },
    //         { v: "Interest to be repaid (on due date)", t: "s", s: styles },
    //         { v: "Total to be paid (Principal + Interest)", t: "s", s: styles },
    //         // { v: "Closing Balance (Opening balance - Principal to be paid)", t: "s", s: styles },
    //     ],
    //     [1, , , , { f: 'C2+D2' }],
    // ];

    // let aoa = [
    //     [
    //         { v: "Sl. No.", t: "s", s: styles },
    //         { v: "Due Date        (DD-MM-YYYY)", t: "s", s: styles },
    //         { v: "Opening Balance (of outstanding Principal)  on due date", t: "s", s: styles },
    //         { v: "Principal to be repaid (on due date)", t: "s", s: styles },
    //         { v: "Interest to be repaid (on due date)", t: "s", s: styles },
    //         { v: "Total to be paid (Principal + Interest)", t: "s", s: styles },
    //         { v: "Closing Balance (Opening balance - Principal to be paid)", t: "s", s: styles },
    //     ],
    //     [1, '', parseFloat(recordData?.amountOfLoanDraw) || 0, , , { f: 'D2+E2' }, { f: 'C2-D2' }],
    //     [2, '', { f: 'G2' }, '', '', '', '']
    // ];
    let aoa = []

    excelHeaders?.forEach(item => {
        let temp = []
        Object.keys(item).forEach(i => {
            temp.push({ v: i, t: "s", s: styles })
        })
        aoa?.push(temp)
        aoa?.push([1, , (parseFloat(recordData?.amountOfLoanDraw) || 0), , , { f: 'D2+E2' }, { f: 'C2-D2' }])
        aoa?.push([2, , { f: 'G2' }, , , ,])
    })

    var ws = XLSX.utils.aoa_to_sheet(aoa);
    var wscols = [];
    var cols_width = 16; // Default cell width
    wscols.push({
        wch: 8
    }); // Set 1stColumn @32 character wide
    wscols.push({
        wch: 12
    }); // Set 1stColumn @32 character wide
    for (var i = 0; i < aoa[0].length - 2; i++) {
        wscols.push({
            wch: cols_width
        });
    }
    ws['!cols'] = wscols;
    ws['!rows'] = [{
        hpx: 60
    }, // "pixels" in row1
    ];
    var wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, fileName);

    const excelBuffer = XLSX.write(wb, { bookType: "xlsx", type: "array" });
    const data = new Blob([excelBuffer], { type: fileType });
    FileSaver.saveAs(data, fileName + fileExtension);
}
export const excelTemplateBulkPaidData = (excelData, recordData, fileName) => {
    const fileType = "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;charset=UTF-8";
    const fileExtension = ".xlsx";

    let styles = {
        font: {
            name: "Calibri",
            sz: 12,
            bold: false,
            color: { rgb: "" }
        },
        alignment: {
            wrapText: true
        },
        fill: {
            fgColor: { rgb: 'e3dac9' }
        },
        border: {
            top: { style: "thin" },
            bottom: { style: "thin" },
            left: { style: "thin" },
            right: { style: "thin" }
        }
    }
    let aoa = []
    excelData?.forEach(item => {
        let temp = []
        Object.keys(item).forEach(i => {
            temp.push({ v: i, t: "s", s: styles })
        })
        aoa?.push(temp)
        aoa?.push([1, , (parseFloat(recordData) || 0), , , { f: 'D2+E2' }, { f: 'C2-D2' }])
        aoa?.push([2, , { f: 'G2' }, , , ,])
    })

    // let aoa = [
    //     [
    //         { v: "Sl. No.", t: "s", s: styles },
    //         { v: "Payment Date        (DD-MM-YYYY)", t: "s", s: styles },
    //         { v: "Opening Balance on Payment date", t: "s", s: styles },
    //         { v: "Principal paid", t: "s", s: styles },
    //         { v: "Interest paid", t: "s", s: styles },
    //         { v: "Total paid (Principal + Interest)", t: "s", s: styles },
    //         { v: "Closing Balance (Opening balance - Principal paid)", t: "s", s: styles },
    //     ],
    //     [1, dateFormatWithoutTime(recordData?.principleRepayStartDate), (parseFloat(recordData?.amountOfLoanDraw) || 0), , , { f: 'D2+E2' }, { f: 'C2-D2' }],
    // ];

    var ws = XLSX.utils.aoa_to_sheet(aoa);
    var wscols = [];
    var cols_width = 16; // Default cell width
    wscols.push({
        wch: 8
    }); // Set 1stColumn @32 character wide
    wscols.push({
        wch: 12
    }); // Set 1stColumn @32 character wide
    for (var i = 0; i < aoa[0].length - 2; i++) {
        wscols.push({
            wch: cols_width
        });
    }
    ws['!cols'] = wscols;
    ws['!rows'] = [{
        hpx: 60
    }, // "pixels" in row1
    ];
    var wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, fileName);

    const excelBuffer = XLSX.write(wb, { bookType: "xlsx", type: "array" });
    const data = new Blob([excelBuffer], { type: fileType });
    FileSaver.saveAs(data, fileName + fileExtension);
}
export const excelTemplateAadhar = (excelData, fileName) => {
    const fileType = "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;charset=UTF-8";
    const fileExtension = ".xlsx";

    let styles = {
        font: {
            name: "Calibri",
            sz: 12,
            bold: false,
            color: { rgb: "" }
        },
        alignment: {
            wrapText: true
        },
        fill: {
            fgColor: { rgb: 'e3dac9' }
        },
        border: {
            top: { style: "thin" },
            bottom: { style: "thin" },
            left: { style: "thin" },
            right: { style: "thin" }
        }
    }
    let aoa = []
    excelData?.forEach(item => {
        let temp = []
        Object.keys(item).forEach(i => {
            temp.push({ v: i, t: "s", s: styles })
        })
        aoa?.push(temp)
        // aoa?.push([1, , (parseFloat(recordData?.amountOfLoanDraw) || 0), , , { f: 'D2+E2' }, { f: 'C2-D2' }])
        // aoa?.push([2, , { f: 'G2' }, , , ,])
    })

    // let aoa = [
    //     [
    //         { v: "Sl. No.", t: "s", s: styles },
    //         { v: "Payment Date        (DD-MM-YYYY)", t: "s", s: styles },
    //         { v: "Opening Balance on Payment date", t: "s", s: styles },
    //         { v: "Principal paid", t: "s", s: styles },
    //         { v: "Interest paid", t: "s", s: styles },
    //         { v: "Total paid (Principal + Interest)", t: "s", s: styles },
    //         { v: "Closing Balance (Opening balance - Principal paid)", t: "s", s: styles },
    //     ],
    //     [1, dateFormatWithoutTime(recordData?.principleRepayStartDate), (parseFloat(recordData?.amountOfLoanDraw) || 0), , , { f: 'D2+E2' }, { f: 'C2-D2' }],
    // ];

    var ws = XLSX.utils.aoa_to_sheet(aoa);
    var wscols = [];
    var cols_width = 16; // Default cell width
    wscols.push({
        wch: 8
    }); // Set 1stColumn @32 character wide
    wscols.push({
        wch: 12
    }); // Set 1stColumn @32 character wide
    for (var i = 0; i < aoa[0].length - 2; i++) {
        wscols.push({
            wch: cols_width
        });
    }
    ws['!cols'] = wscols;
    ws['!rows'] = [{
        hpx: 60
    }, // "pixels" in row1
    ];
    var wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, fileName);

    const excelBuffer = XLSX.write(wb, { bookType: "xlsx", type: "array" });
    const data = new Blob([excelBuffer], { type: fileType });
    FileSaver.saveAs(data, fileName + fileExtension);
}

export const excelTemplateDRMS = (excelData, recordData, fileName) => {
    const fileType = "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;charset=UTF-8";
    const fileExtension = ".xlsx";

    let styles = {
        font: {
            name: "Calibri",
            sz: 12,
            bold: false,
            color: { rgb: "" }
        },
        alignment: {
            wrapText: true
        },
        fill: {
            fgColor: { rgb: 'e3dac9' }
        },
        border: {
            top: { style: "thin" },
            bottom: { style: "thin" },
            left: { style: "thin" },
            right: { style: "thin" }
        }
    }
    let aoa = []
    excelData?.forEach(item => {
        let temp = []
        Object.keys(item).forEach(i => {
            temp.push({ v: i, t: "s", s: styles })
        })
        aoa?.push(temp)
        aoa?.push([1, dateFormatWithoutTime(recordData?.principleRepayStartDate), (parseFloat(recordData?.amountOfLoanDraw) || 0), , ,])
    })

    var ws = XLSX.utils.aoa_to_sheet(aoa);
    var wscols = [];
    var cols_width = 16; // Default cell width
    wscols.push({
        wch: 8
    }); // Set 1stColumn @32 character wide
    wscols.push({
        wch: 12
    }); // Set 1stColumn @32 character wide
    for (var i = 0; i < aoa[0].length - 2; i++) {
        wscols.push({
            wch: cols_width
        });
    }
    ws['!cols'] = wscols;
    ws['!rows'] = [{
        hpx: 60
    }, // "pixels" in row1
    ];
    var wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, fileName);

    const excelBuffer = XLSX.write(wb, { bookType: "xlsx", type: "array" });
    const data = new Blob([excelBuffer], { type: fileType });
    FileSaver.saveAs(data, fileName + fileExtension);
}

export const excelTemplateAuditDetails = (excelHeaders, recordData, fileName, corpRegActId) => {
    const fileType = "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;charset=UTF-8";
    const fileExtension = ".xlsx";

    let styles = {
        font: {
            name: "Calibri",
            sz: 12,
            bold: false,
            color: { rgb: "" }
        },
        alignment: {
            wrapText: true
        },
        fill: {
            fgColor: { rgb: 'e3dac9' }
        },
        border: {
            top: { style: "thin" },
            bottom: { style: "thin" },
            left: { style: "thin" },
            right: { style: "thin" }
        }
    }
    let aoa = []
    console.log("corp red act id in excel function----->>>", corpRegActId == '4');
    console.log("Record data in excel function----->>>", recordData);
    if (corpRegActId == '1' || corpRegActId == '3' || corpRegActId == '5' || corpRegActId == '6') {
        excelHeaders?.forEach(item => {
            let temp = []
            Object.keys(item).forEach(i => {
                temp.push({ v: i, t: "s", s: styles })
            })
            aoa?.push(temp)
            for (let i = 0; i < recordData.length; i++) {
                aoa?.push([i + 1, recordData[i]?.category || '-', recordData[i]?.orgId || '-', recordData[i]?.nameOfTheCorporation || '-',
               recordData[i]?.corpProfileUploaded, recordData[i]?.dataEntredGuaranteeLoans || 0, recordData[i]?.dataEnteredNonGuaranteeLoans || 0,
                recordData[i]?.dataEnteredTotalLoans || 0, recordData[i]?.guaranteeLoans || 0,
                recordData[i]?.nonGuaranteeLoans || 0, recordData[i]?.totalLoans || 0,
                recordData[i]?.legacyLoansStatusName || '-', recordData[i]?.auditReportStatus || '-', recordData[i]?.nameOfTheSectretariat || '-',
                recordData[i]?.nameOfTheCorporationRegAct || '-', recordData[i]?.ifOthers || '-',
                // recordData[i]?.pendingUploadsRemarks || '-',
                recordData[i]?.remarks || '-',
                recordData[i]?.corpFormDate || '-',
                recordData[i]?.latestAuditPlaced || '-',
                recordData[i]?.submittedCAGAuditedAnnualAccountsToSecretariatDepartment || '-',

                recordData[i]?.preparationOfProvisionalFinancialAccounts || '-',
                recordData[i]?.provisionalFinancialAccountsApprovedByBoard || '-',
                recordData[i]?.appointedStatutoryAuditor || '-',
                recordData[i]?.statutoryAuditCompleted || '-',
                recordData[i]?.statutoryAuditReportApprovedByBoard || '-',
                recordData[i]?.statutoryAuditorReportApprovedByAGM || '-',
                recordData[i]?.submittedForCAGAudit || '-',
                recordData[i]?.receivedRemarksFromCAG || '-',
                recordData[i]?.repliedToauditRemarksByCAG || '-',
                recordData[i]?.receivedAuditReportFromCAG || '-',
                recordData[i]?.boardApprovedCAGReport || '-',
              
                ])
            }
        })
    }
    else if (corpRegActId == '4') {
        excelHeaders?.forEach(item => {
            let temp = []
            Object.keys(item).forEach(i => {
                temp.push({ v: i, t: "s", s: styles })
            })
            aoa?.push(temp)
            for (let i = 0; i < recordData.length; i++) {
                aoa?.push([i + 1, recordData[i]?.category || '-', recordData[i]?.orgId || '-', recordData[i]?.nameOfTheCorporation || '-',
             recordData[i]?.corpProfileUploaded, recordData[i]?.dataEntredGuaranteeLoans || 0, recordData[i]?.dataEnteredNonGuaranteeLoans || 0,
                recordData[i]?.dataEnteredTotalLoans || 0, recordData[i]?.guaranteeLoans || 0,
                recordData[i]?.nonGuaranteeLoans || 0, recordData[i]?.totalLoans || 0,
                recordData[i]?.legacyLoansStatusName || '-', recordData[i]?.auditReportStatus || '-',
                 recordData[i]?.nameOfTheSectretariat || '-',
                recordData[i]?.nameOfTheCorporationRegAct || '-',
                recordData[i]?.ifOthers || '-',
                recordData[i]?.remarks || '-',
                recordData[i]?.corpFormDate || '-',
                recordData[i]?.latestAuditPlaced || '-',
                recordData[i]?.submittedCAGauditedAnnualAccountsToStateAuditDepartment || '-',

                recordData[i]?.preparationOfProvisionalFinancialAccounts || '-',
                recordData[i]?.approvedByMunicipalStandingCommittee || '-',
                recordData[i]?.submittedToStateAuditDepartment || '-',
                recordData[i]?.submittedForCAGAudit || '-',
                recordData[i]?.receivedAuditReportFromCAG || '-',
             




                ])
            }
        })

    }
    else {

        excelHeaders?.forEach(item => {
            let temp = []
            Object.keys(item).forEach(i => {
                temp.push({ v: i, t: "s", s: styles })
            })
            aoa?.push(temp)
            for (let i = 0; i < recordData.length; i++) {
                aoa?.push([i + 1, recordData[i]?.category || '-', recordData[i]?.orgId || '-', recordData[i]?.nameOfTheCorporation || '-',
              recordData[i]?.corpProfileUploaded, recordData[i]?.dataEntredGuaranteeLoans || 0, recordData[i]?.dataEnteredNonGuaranteeLoans || 0,
                recordData[i]?.dataEnteredTotalLoans || 0, recordData[i]?.guaranteeLoans || 0,
                recordData[i]?.nonGuaranteeLoans || 0, recordData[i]?.totalLoans || 0,
                recordData[i]?.legacyLoansStatusName || '-', recordData[i]?.auditReportStatus || '-', recordData[i]?.nameOfTheSectretariat || '-',
                recordData[i]?.nameOfTheCorporationRegAct || '-', recordData[i]?.ifOthers || '-',
                recordData[i]?.remarks || '-',
                recordData[i]?.corpFormDate || '-',
                recordData[i]?.latestAuditPlaced || '-',
                recordData[i]?.placedInGeneralBodymeeting || '-',
          

                recordData[i]?.annualAccountsPrepared || '-',
                recordData[i]?.auditByInternalAuditorCompleted || '-',
                recordData[i]?.auditorAppointedByTheChiefAuditorOfCoOperativeSocieties || '-',
                recordData[i]?.auditCertificateIssiuedByChiefAuditor || '-',
               


                ])
            }
        })

    }

    var ws = XLSX.utils.aoa_to_sheet(aoa);
    var wscols = [];
    var cols_width = 16; // Default cell width
    wscols.push({
        wch: 8
    }); // Set 1stColumn @32 character wide
    wscols.push({
        wch: 12
    }); // Set 1stColumn @32 character wide
    for (var i = 0; i < aoa[0].length - 2; i++) {
        wscols.push({
            wch: cols_width
        });
    }
    ws['!cols'] = wscols;
    ws['!rows'] = [{
        hpx: 60
    }, // "pixels" in row1
    ];
    var wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, fileName);

    const excelBuffer = XLSX.write(wb, { bookType: "xlsx", type: "array" });
    const data = new Blob([excelBuffer], { type: fileType });
    FileSaver.saveAs(data, fileName + fileExtension);
}
export const excelTemplateAuditDetailsAll = (excelHeaders, recordData, fileName, corpRegActId) => {
    const fileType = "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;charset=UTF-8";
    const fileExtension = ".xlsx";

    let styles = {
        font: {
            name: "Calibri",
            sz: 12,
            bold: false,
            color: { rgb: "" }
        },
        alignment: {
            wrapText: true
        },
        fill: {
            fgColor: { rgb: 'e3dac9' }
        },
        border: {
            top: { style: "thin" },
            bottom: { style: "thin" },
            left: { style: "thin" },
            right: { style: "thin" }
        }
    }
    let aoa = []
    console.log("corp red act id in excel function----->>>", corpRegActId == '4');
    console.log("Record data in excel function----->>>", recordData);

    excelHeaders?.forEach(item => {
        let temp = []
        Object.keys(item).forEach(i => {
            temp.push({ v: i, t: "s", s: styles })
        })
        aoa?.push(temp)
        for (let i = 0; i < recordData.length; i++) {
            aoa?.push([i + 1, recordData[i]?.category || '-', recordData[i]?.orgId || '-', recordData[i]?.nameOfTheCorporation || '-',
          recordData[i]?.corpProfileUploaded, recordData[i]?.dataEntredGuaranteeLoans || 0, recordData[i]?.dataEnteredNonGuaranteeLoans || 0,
            recordData[i]?.dataEnteredTotalLoans || 0, recordData[i]?.guaranteeLoans || 0,
            recordData[i]?.nonGuaranteeLoans || 0, recordData[i]?.totalLoans || 0,
            recordData[i]?.legacyLoansStatusName || '-', recordData[i]?.auditReportStatus || '-', recordData[i]?.nameOfTheSectretariat || '-',
            recordData[i]?.nameOfTheCorporationRegAct || '-', recordData[i]?.ifOthers || '-',
            recordData[i]?.remarks || '-',
            recordData[i]?.corpFormDate || '-',
            recordData[i]?.latestAuditPlaced || '-',
            recordData[i]?.submittedCAGAuditedAnnualAccountsToSecretariatDepartment || '-',


            recordData[i]?.preparationOfProvisionalFinancialAccounts || '-', recordData[i]?.provisionalFinancialAccountsApprovedByBoard || '-',
            recordData[i]?.appointedStatutoryAuditor || '-', recordData[i]?.statutoryAuditCompleted || '-',
            recordData[i]?.statutoryAuditReportApprovedByBoard || '-', recordData[i]?.statutoryAuditorReportApprovedByAGM || '-',
            recordData[i]?.submittedForCAGAudit || '-', recordData[i]?.receivedRemarksFromCAG || '-',
            recordData[i]?.repliedToauditRemarksByCAG || '-', recordData[i]?.receivedAuditReportFromCAG || '-',
            recordData[i]?.boardApprovedCAGReport || '-',
            recordData[i]?.approvedByMunicipalStandingCommittee || '-', recordData[i]?.submittedToStateAuditDepartment || '-',
            recordData[i]?.submittedCAGauditedAnnualAccountsToStateAuditDepartment || '-', 
            recordData[i]?.annualAccountsPrepared || '-',
            recordData[i]?.auditByInternalAuditorCompleted || '-', recordData[i]?.auditorAppointedByTheChiefAuditorOfCoOperativeSocieties || '-',
            recordData[i]?.auditCertificateIssiuedByChiefAuditor || '-', recordData[i]?.placedInGeneralBodymeeting || '-',
            ])
        }
    })

    var ws = XLSX.utils.aoa_to_sheet(aoa);
    var wscols = [];
    var cols_width = 16; // Default cell width
    wscols.push({
        wch: 8
    }); // Set 1stColumn @32 character wide
    wscols.push({
        wch: 12
    }); // Set 1stColumn @32 character wide
    for (var i = 0; i < aoa[0].length - 2; i++) {
        wscols.push({
            wch: cols_width
        });
    }
    ws['!cols'] = wscols;
    ws['!rows'] = [{
        hpx: 60
    }, // "pixels" in row1
    ];
    var wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, fileName);

    const excelBuffer = XLSX.write(wb, { bookType: "xlsx", type: "array" });
    const data = new Blob([excelBuffer], { type: fileType });
    FileSaver.saveAs(data, fileName + fileExtension);
}





export function OnlyNumbers(value) {
    if (value !== '') {
        var pattern = /^[1-9]\d*(\.\d+(?:\.\d{1,2}))?$/
        return pattern.test(value)
    } else {
        return true;
    }
}

export const customSort = (list, sortItem) => {
    return list?.sort((a, b) => {
        if (a[sortItem] < b[sortItem]) {
            return -1;
        }
        if (a[sortItem] > b[sortItem]) {
            return 1;
        }
        return 0;
    })
}


export function InsertConfirmationPopupWithIcon(props) {
    return (
        <>
            <Popconfirm
                //placement="rightTop"
                title={props?.title || "Are you sure want to Insert?"}
                onConfirm={() => props.confirm()}
                okText="Yes"
                cancelText="No"
            >
                {props?.component} </Popconfirm>
        </>
    )
}
export function UpdateConfirmationPopupWithIcon(props) {
    return (
        <>
            <Popconfirm
                //placement="rightTop"
                title={props?.title || "Are you sure want to update?"}
                onConfirm={() => props.confirm()}
                okText="Yes"
                cancelText="No"
            >
                {props?.component} </Popconfirm>
        </>
    )
}
export function CreateAndAlterConfirmationPopupWithIcon(props) {
    return (
        <>
            <Popconfirm
                //placement="rightTop"
                title={props?.title || "Are you sure want to create?"}
                onConfirm={() => props.confirm()}
                okText="Yes"
                cancelText="No"
            >
                {props?.component} </Popconfirm>
        </>
    )
}

export function TotalOfRows(value){
    return(
        <>
      

        </>
    )
}

export function DeleteConfirmationPopup(props) {
    return (
        <>
            <Popconfirm
                //placement="rightTop"
                title={"Are you sure want to delete?"}
                onConfirm={() => props.confirm()}
                okText="Yes"
                cancelText="No"
            >
                <Button size='sm' variant="danger" >Delete</Button> </Popconfirm>
        </>
    )
}


export const NameValidation = (value, key, minLength, MaxLength) => {
    if (value?.length < minLength) {
        showNotification("error", "Please enter Valid " + key)
        return ""
    } else if (value?.length > MaxLength) {
        showNotification("error", "Length Should not exceed more than " + MaxLength + "Characters")
        return ""

    } else {
        return value
    }
}
export function TrimString(value) {
    if (value !== "") {
        return value.trim()
    }
}
export const isValidNameWithSpecialCharacters = (value) => {

    if (value != "") {

        var pattern = /^[a-zA-Z\s\.~!@#$%^&*()_-]+$/
        return pattern.test(value)
    } else {
        return true;
    }

}
export function isValidRemarks(value) {
    console.log(value);
    if (value != "") {
        var pattern = /^[^<>'"/;`|%]*$/
        return pattern.test(value)
    } else {
        return true;
    }
}
export function isValidName(value) {
    console.log(value);
    if (value != "") {
        var pattern = /^[A-Za-z()-., ]*$/
        return pattern.test(value)
    } else {
        return true;
    }
}
export function isValidpartNo(value) {
    console.log(value);
    if (value != "") {
        var pattern = /^[A-Za-z0-9()-., ]*$/
        return pattern.test(value)
    } else {
        return true;
    }
}
export const Global_Constants = { history: '' };
export function ClearLocalStorage() {
    localStorage.removeItem('token');
    localStorage.clear();
  }
  export default async function Sweetalert(text, icon) {
    const isConfirm = await Swal.fire({ text: text, icon: icon, confirmButtonColor: '#3085d6', allowEnterKey: false, allowEscapeKey: false, allowOutsideClick: false, confirmButtonText: "Ok" });
    return isConfirm;
  
  }
  export function isValidMobile(value) {
    if (value !== "") {
        var pattern = /^[6-9]\d{9}$/
        return pattern.test(value)
    } else {
        return true;
    }
}

// export function isValidMobileNumber(value) {
//     if (value != "") {
//         //var pattern = /^[1-9]\d*(\.\d+)?$/;
//         var pattern = /^[6-9]+(?:)?(\d+)?$/
//         return pattern.test(value);
//     } else {
//         return true;
//     }
// }

export function isValidAlphaNumeric(value) {
    if (value != "") {

        var pattern = /^[0-9a-zA-Z]+$/
        return pattern.test(value)
    } else {
        return true;
    }
}
export function isValidPassword(value) {
    if (value != "") {
        var pattern = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/
        return pattern.test(value)
    } else {
        return true;
    }
}

export function DeleteConfirmationPopupWithIcon2(props) {
    return (
        <>
            <Popconfirm
                //placement="rightTop"
                title={"Data Will be Lost Forever Are you sure want to Proceed ?"}
                onConfirm={() => props.confirm()}
                okText="proceed"
                cancelText="Cancel"
            >
                {props?.component} </Popconfirm>
        </>
    )
}

export function isValidBankAcNo(value) {
    if (value != "") {
        var pattern = /^[0-9]{1,18}$/
        return pattern.test(value)
    } else {
        return true;
    }
}


export function isValidIfscNo(value) {
    if (value != "") {
        var pattern = /^[A-Za-z]{4}0[A-Z0-9a-z]{6}$/  // exactlen 11,First 4 alphabets,5th character is zero,Last six characters (usually numeric, but can be alphabetic)
        return pattern.test(value)
    } else {
        return true;
    }
}


