import moment from "moment";
import { Button, Col, Row } from "react-bootstrap";
import DatePicker from "react-datepicker";
import { CALENDAR_ICON } from "../../Services/CommonServices/commonFunctions";
import '../../Assets/Styles/CustomInputs.css';

export const CustomReactDate = ({
    name, dateFormat, placeholderText, selected, setFieldValue, minDate, maxDate, autoComplete, className, value, prinInterestFields, isDisabled
}) => {
    // const dateRef = useRef(null)
    return (
        <Row className="">
            <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12} className="">
                <div className="d-flex">
                    <Button className='btn btn-link bg-secondary'  >
                        <CALENDAR_ICON className='text-light '
                        // onClick={() => dateRef.current?.click()}
                        />
                    </Button>


                    <DatePicker
                        className={className}
                        name={name}
                        dateFormat={dateFormat}
                        placeholderText={placeholderText}
                        selected={selected}
                        onChange={date => {
                            console.log('date in custome comp ', date)
                            setFieldValue(name, date)
                            if (prinInterestFields?.length > 0) {
                                prinInterestFields?.forEach(item => setFieldValue(item, new Date(moment(date, "YYYY-MM-DD").add(30, 'days'))))
                            }
                        }}
                        // value={value}
                        minDate={minDate}
                        maxDate={maxDate}
                        showMonthDropdown
                        showYearDropdown
                        scrollableYearDropdown
                        scrollableMonthYearDropdown
                        dropdownMode="scroll"
                        disabled={isDisabled}
                        // showYearPicker

                        // showFullMonthYearPicker
                        // showFourColumnMonthYearPicker
                        // autoComplete={autoComplete}
                        // showIcon={true}
                        disabledKeyboardNavigation={false}
                    // showMonthYearPicker
                    // showFullMonthYearPicker
                    // showFourColumnMonthYearPicker
                    />
                </div>
            </Col>
        </Row>
    );
}