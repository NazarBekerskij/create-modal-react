import "./App.css";
import OpenModal from "./components/OpenModal/OpenModal";


import { useState } from "react";

import Title from "./components/Title/Title";
import Modal from "./components/Modal/Modal";

function App() {

 const [isModal, setIsModal] = useState(false)

 const handleToggleModal = () => {
  setIsModal(prev => !prev)
 }

 const [contact, setContact] = useState([])

 const onAddContacts = (newContacts) => {
    setContact(prev => ([...prev, newContacts]),
    handleToggleModal()
 )
}


  return (
    <div>
      <Title text='Contacts'/>
      <OpenModal openModal={handleToggleModal} text='Add Contacts'/>
     {isModal && <Modal closeModal={handleToggleModal} onAddContacts={onAddContacts}/>}
    </div>
  );
}

export default App;
