import { useState } from "react";
import style from "./Modal.module.css";
import { nanoid } from "nanoid";

function Modal({ closeModal, onAddContacts }) {
  const [formData, setFormData] = useState({
    firstName: "",
    secondName: "",
    tel: "",
    email: "",
  });

  const handleBackDropClick = (e) => {
    if (e.target === e.currentTarget) {
      closeModal();
    }
  };

  const handleChangeInput = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };
  console.log(formData);

  const handleSubmit = (e) => {
    e.preventDefault()

    const newContacts = {
        id: nanoid(),
        ...formData
    }
    onAddContacts(newContacts)
  }
  

  return (
    <div className={style.backdrop} onClick={handleBackDropClick}>
      <div className={style.modal}>
        <form className={style.form}>
          <button onClick={closeModal} type="button">
            x
          </button>
          <input
            type="text"
            name="firstName"
            value={formData.firstName}
            onChange={handleChangeInput}
          />
          <input
            type="text"
            name="secondName"
            value={formData.secondName}
            onChange={handleChangeInput}
          />
          <input
            type="tel"
            name="tel"
            value={formData.tel}
            onChange={handleChangeInput}
          />
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChangeInput}
          />
          <button type="submit">Add</button>
        </form>
      </div>
    </div>
  );
}

export default Modal;
