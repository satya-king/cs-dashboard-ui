import { Field } from "formik";
import React, { useEffect, useState } from "react";
import { Col, Row } from "react-bootstrap";

function DynamicTextBoxes(props) {
  const { count, boxes, setFieldValue, values, number } = props;
  const [textBoxes, setTextBoxes] = useState([]);
  
  useEffect(() => {
    var temp = [];
    for (let index = 0; index < parseInt(number); index++) {
      temp.push({ id: index, value: "" });
    }
    setTextBoxes(temp);
  }, [number]);

  const handleTextBoxChange = (id, event) => {
    const newTextBoxes = textBoxes.map((textBox) => {
      if (textBox.id === id) {
        return { ...textBox, value: event.target.value };
      }
      return textBox;
    });
    setTextBoxes(newTextBoxes);
    const varsData = newTextBoxes.map((x) => x.value);
    setFieldValue("customPayload", {
      ...values?.customPayload,
      vars: varsData,
    });
  };

  return (
    <Row>
      {textBoxes.map((textBox, index) => (
        <Col xs={12} sm={12} md={12} lg={parseInt(12/number)} xl={parseInt(12/number)} xxl={parseInt(12/number)} className="">

          <label>
            Variable { index + 1 }
          </label>

          <Field
            type="text"
            key={textBox.id}
            className="form-control"
            onChange={(event) => handleTextBoxChange(textBox.id, event)}
            value={textBox.value}
          />
        </Col>
      ))}
    </Row>
  );
}

export default DynamicTextBoxes;
