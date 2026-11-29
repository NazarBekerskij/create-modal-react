import "./App.css";

import { useState, useEffect } from "react";

import OpenModal from "./components/OpenModal/OpenModal";
import Title from "./components/Title/Title";
import Modal from "./components/Modal/Modal";
import ContactsList from "./components/ContactsList/ContactsList";

function App() {

  const [contacts, setContacts] = useState(() => (
    JSON.parse(localStorage.getItem("contacts")) || []
  ))

  useEffect(() => {
    localStorage.setItem("contacts", JSON.stringify(contacts))
  }, [contacts])
  
  const handleAddContact = (newContact) => {
    setContacts(prev => [...prev, newContact])
  }


  const [isModal, setIsModal] = useState(false)
  
  const handleToggleModal = () => {
    setIsModal(prev => !prev)
  }


  const handleDelete = (contactsId) => {
    setContacts(prev => (
      prev.filter(contact => contact.id !== contactsId)
    ))
  }

  return (
    <div>
      <Title text="Contacts" />
      <OpenModal onOpen={handleToggleModal} text="Add contacts" />
      {isModal && (
        <Modal 
        onAddContact={handleAddContact}
        onClose={handleToggleModal}
        />
      )}

      <ContactsList contacts={contacts} onDelete={handleDelete}/>
    </div>
  );
}

export default App;
