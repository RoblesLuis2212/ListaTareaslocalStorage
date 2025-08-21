import ListGroup from "react-bootstrap/ListGroup";
import ItemTarea from "./ItemTarea";

const ListaTareas = (props) => {
  return (
    <ListGroup className="mt-2">
      {props.tarea.map((tarea, indice) => (
        <ItemTarea
          key={indice}
          tarea={tarea}
          borrarTarea={props.borrarTarea}
        ></ItemTarea>
      ))}
    </ListGroup>
  );
};

export default ListaTareas;
