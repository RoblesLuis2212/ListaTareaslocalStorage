import React from "react";
import { ListGroupItem } from "react-bootstrap";
import Button from "react-bootstrap/Button";

const ItemTarea = () => {
  return (
    <ListGroupItem className="d-flex justify-content-between">
      Deberia ir a comprar pan
      <Button variant="primary">X</Button>
    </ListGroupItem>
  );
};

export default ItemTarea;
