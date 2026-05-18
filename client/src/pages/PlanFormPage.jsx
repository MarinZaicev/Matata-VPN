import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  createPlan,
  getPlanById,
  updatePlan
} from "../services/planService";
import ErrorMessage from "../components/ErrorMessage";

function PlanFormPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const isEdit = Boolean(id);

  const [form, setForm] = useState({
    name: "",
    price: "",
    durationDays: "",
    speedLimit: "",
    devices: "",
    description: ""
  });

  const [error, setError] = useState("");

  useEffect(() => {
    async function loadPlan() {
      if (isEdit) {
        const data = await getPlanById(id);
        setForm(data);
      }
    }

    loadPlan();
  }, [id, isEdit]);

  function handleChange(event) {
    setForm({
      ...form,
      [event.target.name]: event.target.value
    });
  }

  function validate() {
    if (!form.name.trim()) return "Название обязательно";
    if (Number(form.price) <= 0) return "Цена должна быть больше 0";
    if (Number(form.durationDays) <= 0) return "Срок должен быть больше 0";
    if (!form.speedLimit.trim()) return "Укажите скорость";
    if (Number(form.devices) <= 0) return "Количество устройств должно быть больше 0";
    if (!form.description.trim()) return "Описание обязательно";

    return "";
  }

  async function handleSubmit(event) {
    event.preventDefault();

    const validationError = validate();

    if (validationError) {
      setError(validationError);
      return;
    }

    try {
      if (isEdit) {
        await updatePlan(id, form);
      } else {
        await createPlan(form);
      }

      navigate("/admin");
    } catch (error) {
      setError(error.response?.data?.message || "Ошибка сохранения");
    }
  }

  return (
    <section>
      <h1>{isEdit ? "Редактирование тарифа" : "Добавление тарифа"}</h1>

      <form onSubmit={handleSubmit} className="form">
        <input
          name="name"
          value={form.name}
          onChange={handleChange}
          placeholder="Название"
        />

        <input
          name="price"
          value={form.price}
          onChange={handleChange}
          placeholder="Цена"
          type="number"
        />

        <input
          name="durationDays"
          value={form.durationDays}
          onChange={handleChange}
          placeholder="Срок в днях"
          type="number"
        />

        <input
          name="speedLimit"
          value={form.speedLimit}
          onChange={handleChange}
          placeholder="Скорость"
        />

        <input
          name="devices"
          value={form.devices}
          onChange={handleChange}
          placeholder="Количество устройств"
          type="number"
        />

        <textarea
          name="description"
          value={form.description}
          onChange={handleChange}
          placeholder="Описание"
        />

        {error && <ErrorMessage message={error} />}

        <button type="submit">Сохранить</button>
      </form>
    </section>
  );
}

export default PlanFormPage;