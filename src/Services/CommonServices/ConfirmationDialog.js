import React from 'react';
import { Modal, Button } from 'react-bootstrap';

const ConfirmationModal = (props) => {
    return (
        <Modal show={props.show} onHide={() => props.cancel()}
            keyboard size={props?.size}
        >
            {
                props?.headerMessage &&
                <Modal.Body >
                    <div className='text-danger m-1' >Please read before proceed....</div>
                    <p className=' m-1' style={{ fontSize: '14px' }}> {props?.headerMessage}</p>
                </Modal.Body>
            }
            <Modal.Body>
                <p className='text-danger m-1 fw-bold ' >{props?.message}</p>
            </Modal.Body>
            <Modal.Footer>
                <Button variant="danger" onClick={() => props.cancel()}>
                    Cancel
                </Button>
                <Button variant="info" onClick={() => props.confirm()}>Proceed
                </Button>
            </Modal.Footer>
        </Modal>
    )
}

export default ConfirmationModal;