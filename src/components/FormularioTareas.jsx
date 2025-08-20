import Form from "react-bootstrap/Form";
import Button from "react-bootstrap/Button";

const FormularioTareas = () => {
  return (
    <section>
      <Form>
        <Form.Group className="mb-3 d-flex justify-content-center">
          <Form.Control type="text" placeholder="agregue una tarea" />
          <Button variant="success" type="submit" className="ms-2">
            Agregar
          </Button>
        </Form.Group>
      </Form>
    </section>
  );
};

export default FormularioTareas;
