import React from 'react'
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { EditTask as EditTaskAction } from '../redux/todoSlice/todoSlice';

const EditTaskModal = ({ id }) => {
  const [show, setShow] = useState(false);
  const dispatch = useDispatch();

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);
  const [edited, setEdited] = useState({
    title: '',
    description: '',
  });

  return (
    <div>
      <button className="btn-edit" onClick={handleShow}>
        ✏️ Edit
      </button>

      <Modal show={show} onHide={handleClose} centered>
        <Modal.Header closeButton>
          <Modal.Title>Edit Task</Modal.Title>
        </Modal.Header>
        <Modal.Body className="inps">
          <input
            type="text"
            placeholder="Enter Task Title"
            onChange={(e) => setEdited({ ...edited, title: e.target.value })}
          />
          <input
            type="text"
            placeholder="Enter Task Description"
            onChange={(e) => setEdited({ ...edited, description: e.target.value })}
          />
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            Cancel
          </Button>
          <Button
            variant="primary"
            onClick={() => {
              dispatch(EditTaskAction({ id: id, edited }));
              handleClose();
            }}
          >
            Save Changes
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
};

export default EditTaskModal;