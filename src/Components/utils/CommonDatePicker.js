import React, { useEffect, useState } from "react";
import { useField, useFormikContext } from "formik";
import * as CSDASH from "react-bootstrap";
// import { CALENDAR_ICON } from "./commonFunctions";
import moment from "moment";
import 'antd/dist/antd';
import { DatePicker, ConfigProvider, Select, Space } from 'antd';

import 'moment/locale/en-in';
import locale from 'antd/es/date-picker/locale/hi_IN';
import { CALENDAR_ICON } from "../../Components/commonFunctions";


const { Option } = Select;

moment.locale('en-IN', {
    week: {
        dow: 3 /// Date offset
    }
});
export function getCurrentDate() {
    // return moment(new Date()).tz("Asia/Kolkata").format("yyyy-MM-DD");
}

//for onChanging the date and convert it to the timzone
export function onChangeFormat(date) {
    if (date !== '') {
        // return moment(date).tz("Asia/Kolkata").format("yyyy-MM-DD");
    }

}

// export function dateFormatWithoutTime(date) {
//     //return date ? moment(date).format("DD-MM-yyyy") : '';
//     return date && moment(date).format("DD-MM-yyyy");
// }


const setLocalZone = (date) => {
    let timezone = 'GMT';
    const dateWithoutZone = moment.tz(date, timezone).format("YYYY-MM-DDTHH:mm:ss.SSS")
    const localZone = moment(dateWithoutZone).format("Z")
    const dateWithLocalZone = [dateWithoutZone, localZone].join("")
    return new Date(dateWithLocalZone)
}


const maxDate = (value) => {
    // const form = this.props.form;
    // Can not select days before today and today
    return value > (new Date);
};



const minDate = (value) => {
    // const form = this.props.form;
    // Can not select days before today and today
    return value ? (value < new Date) : true;
};

const MaxDate = (current, props) => {
    let endCheck = true;
    let maxDate = moment(props?.maxDate).endOf('day').toDate();
    if (maxDate) {
        endCheck = current && current > maxDate;
    }
    return maxDate && endCheck
};

const setMinAndMax = (current, props) => {
    let startCheck = true;
    let endCheck = true;
    let minDate = moment(props?.minDate).startOf('day').toDate();
    let maxDate = moment(props?.maxDate).endOf('day').toDate();
    if (minDate) {
        startCheck = current && current < minDate;
    }
    if (maxDate) {
        endCheck = current && current > maxDate;
    }
    return (minDate && startCheck) || (maxDate && endCheck);
};
export const CommonDatePicker = ({ ...props }) => {
    // const [startDate, setStartDate] = useState(new Date());
    const { setFieldValue } = useFormikContext();
    const [field] = useField(props);
    return (

        <CSDASH.FormGroup>
            <CSDASH.InputGroup className="mb-3" style={{ flexWrap: 'nowrap' }}>
                <CSDASH.InputGroup.Text id="basic-addon1"><CALENDAR_ICON /></CSDASH.InputGroup.Text>
                <ConfigProvider locale={locale}>
                    <DatePicker
                        {...field}
                        className="form-control"
                        allowClear={true}
                        disabledDate={(val) => setMinAndMax(val, props)}
                        format="DD-MM-YYYY"
                        disabled={props?.disabled}
                        placeholder="DD-MM-YYYY"
                        value={(field.value && moment(field.value, 'YYYY-MM-DD')) || null}
                        onChange={(date, dateString) => {
                            setFieldValue(field.name, (date ? moment(date).tz("Asia/Kolkata").format("yyyy-MM-DD") : null));
                        }}
                    />
                </ConfigProvider>
            </CSDASH.InputGroup>
        </CSDASH.FormGroup>

    );
};

export function convertToDate(date) {
    return moment(date).tz("Asia/Kolkata").format("yyyy-MM-DD")
}


export const CurrentDatePicker = ({ ...props }) => {
    // const [startDate, setStartDate] = useState(new Date());
    const { setFieldValue } = useFormikContext();
    const [field] = useField(props);
    return (
        <CSDASH.FormGroup>
            <CSDASH.InputGroup className="mb-3" style={{ flexWrap: 'nowrap' }}>
                <CSDASH.InputGroup.Text id="basic-addon1"><CALENDAR_ICON /></CSDASH.InputGroup.Text>
                <ConfigProvider locale={locale}>
                    <DatePicker
                        {...field}
                        className="form-control"
                        allowClear={true}
                        disabledDate={maxDate}
                        format="DD-MM-YYYY"
                        placeholder="DD-MM-YYYY"
                        disabled={props?.disabled}
                        //defaultPickerValue={(field.value && new Date(field.value)) || null}
                        value={(field.value && moment(field.value, 'YYYY-MM-DD')) || null}
                        onChange={(date, dateString) => {
                            setFieldValue(field.name, (date ? moment(date).tz("Asia/Kolkata").format("yyyy-MM-DD") : null));
                        }}
                    />
                </ConfigProvider>
            </CSDASH.InputGroup>
        </CSDASH.FormGroup>
    );
};


export const CDP = ({ ...props }) => {
    // const [startDate, setStartDate] = useState(new Date());
    const { setFieldValue } = useFormikContext();
    const [field] = useField(props);
    return (

        <CSDASH.FormGroup>
            <CSDASH.InputGroup className="mb-3" style={{ flexWrap: 'nowrap' }}>
                <CSDASH.InputGroup.Text id="basic-addon1"><CALENDAR_ICON /></CSDASH.InputGroup.Text>
                <ConfigProvider locale={locale}>
                    <DatePicker
                        {...field}
                        className="form-control"
                        allowClear={true}
                        disabledDate={minDate}
                        format="DD-MM-YYYY"
                        placeholder="DD-MM-YYYY"
                        value={(field.value && moment(field.value, 'YYYY-MM-DD')) || null}
                        onChange={(date, dateString) => {
                            setFieldValue(field.name, (date ? moment(date).tz("Asia/Kolkata").format("yyyy-MM-DD") : null));
                        }}
                        style={{ zIndex: 1000 }}
                    />
                </ConfigProvider>
            </CSDASH.InputGroup>
        </CSDASH.FormGroup>
    );
};


export const CustomChangeDatePicker = ({ ...props }) => {
    const { setFieldValue } = useFormikContext();
    const [field] = useField(props);
    return (

        <CSDASH.FormGroup>
            <CSDASH.InputGroup className="mb-3" style={{ flexWrap: 'nowrap' }}>
                <CSDASH.InputGroup.Text id="basic-addon1"><CALENDAR_ICON /></CSDASH.InputGroup.Text>
                <ConfigProvider locale={locale}>
                    <DatePicker
                        {...field}
                        className="form-control"
                        allowClear={true}
                        //  disabledDate={(val) => setMinAndMax(val, props)}
                        format="DD-MM-YYYY"
                        //disabled={props?.disabled}
                        placeholder="DD-MM-YYYY"
                        value={(field.value && moment(field.value, 'YYYY-MM-DD')) || null}
                        onChange={(date, dateString) => {
                            setFieldValue(field.name, (date ? (date).tz("Asia/Kolkata").format("yyyy-MM-DD") : null));
                        }}
                    />
                </ConfigProvider>
            </CSDASH.InputGroup>
        </CSDASH.FormGroup>

    );
};

const disabledRangePickerDate = (current) => {
    return current && current > moment().endOf('day');
};

export const DateRagePicker = ({ ...props }) => {
    const { RangePicker } = DatePicker
    return (

        <CSDASH.FormGroup>
            <CSDASH.InputGroup className="mb-3" style={{ flexWrap: 'nowrap' }}>
                <CSDASH.InputGroup.Text id="basic-addon1"><CALENDAR_ICON />{props.namefordate}<span className='text-danger'>{props?.requiredMark}</span></CSDASH.InputGroup.Text>
                <ConfigProvider locale={locale}>
                    <RangePicker className="form-control"
                        disabledDate={disabledRangePickerDate}
                        value={(props?.value) || null}
                        onChange={val => props?.setValue(val)}
                        format="DD-MM-YYYY" />
                </ConfigProvider>
            </CSDASH.InputGroup>
        </CSDASH.FormGroup>

    );
}







