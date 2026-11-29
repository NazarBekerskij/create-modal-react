import styles from "./Modal.module.css";
import { useState } from "react";
import { nanoid } from "nanoid";

function Modal({onClose, onAddContact}) {

    const [formData, setFormData] = useState({
        firstName: "",
        secondName: "",
        tel: "",
        email: "",
    })

    const handleChange = (e) => {
        const {name, value} = e.target
        setFormData((prev) => ({
            ...prev,
            [name]: value
        }))
    }

    const handleSubmit = (e) => {
        e.preventDefault()

        const newContact = {
            id: nanoid(),
            ...formData
        }

        onAddContact(newContact)

        onClose()
    } 

    
  return (
    <div className={styles.backdrop}>
      <div className={styles.modal}>
        <form onSubmit={handleSubmit} className={styles.form}>
        <button type="button" onClick={onClose}>
            x
        </button>
          <input type="text" value={formData.firstName} name="firstName" onChange={handleChange}/>
          <input type="text" value={formData.secondName} name="secondName" onChange={handleChange}/>
          <input type="tel" value={formData.tel} name="tel" onChange={handleChange}/>
          <input type="email" value={formData.email} name="email" onChange={handleChange}/>
            <button type="submit">Add Contacts</button>
        </form>
      </div>
    </div>
  );
}


export default Modal