import Form from "react-bootstrap/Form";
import Button from "react-bootstrap/Button";
import ListaTareas from "./ListaTareas";
import { useForm } from "react-hook-form";
import { useEffect, useState } from "react";

const FormularioTareas = () => {
  //Logica del componente
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const tareasLocalStorage = JSON.parse(localStorage.getItem("TareaKey")) || [];

  const [tareas, setTareas] = useState(tareasLocalStorage);

  useEffect(() => {
    localStorage.setItem("TareaKey", JSON.stringify(tareas));
  }, [tareas]);

  const postValidaciones = (data) => {
    setTareas([...tareas, data.tarea]);
    reset();
  };

  const borrarTarea = (nombreTarea) => {
    const tareaFiltrada = tareas.filter(
      (ItemTarea) => ItemTarea != nombreTarea
    );
    setTareas(tareaFiltrada);
  };

  return (
    <section>
      <Form onSubmit={handleSubmit(postValidaciones)}>
        <Form.Group className="mb-3 d-flex justify-content-center">
          <Form.Control
            type="text"
            placeholder="agregue una tarea"
            {...register("tarea", {
              required: "La tarea es un campo obligatorio",
              minLength: {
                value: 2,
                message: "La tarea debe contener al menos 2 caracteres",
              },
              maxLength: {
                value: 50,
                message: "La tarea debe contener maximo 50 caracteres",
              },
            })}
          />
          <Button variant="success" type="submit" className="ms-2">
            Agregar
          </Button>
        </Form.Group>
        <Form.Text className="text-danger">{errors.tarea?.message}</Form.Text>
      </Form>
      <ListaTareas tarea={tareas} borrarTarea={borrarTarea}></ListaTareas>
    </section>
  );
};

export default FormularioTareas;
