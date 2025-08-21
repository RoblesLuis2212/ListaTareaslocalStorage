import React from "react";
import { ListGroupItem } from "react-bootstrap";
import Button from "react-bootstrap/Button";
import ListGroup from "react-bootstrap/ListGroup";

const ItemTarea = ({ tarea, borrarTarea }) => {
  return (
    <ListGroup.Item className="d-flex justify-content-between mt-4">
      {tarea}
      <Button variant="primary" onClick={() => borrarTarea(tarea)}>
        X
      </Button>
    </ListGroup.Item>
  );
};

export default ItemTarea;
