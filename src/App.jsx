import './App.css'
import { Component } from 'react'

import Title from './components/Title/Title'
import Form from './components/Form/Form'
import OpenForm from './components/OpenForm/OpenForm'
import Contacts from './components/Contacts/Contacts'
import { nanoid } from 'nanoid'

class App extends Component {
  state = {
    isModal: false,
    firstName: "",
    secondName: "",
    contacts: [],
  }

  handleChangeInput = (e) => {
    const {name, value} = e.target

    this.setState({
      [name]: value
    })
  }

  ToggleModal = () => {
    this.setState((prev) => ({
      isModal: !prev.isModal
    }))
  }

  handleSubmit = (e) => {
    e.preventDefault()

    const {firstName, secondName} = this.state

    if(firstName.trim() === "" || secondName.trim() === ""){return;}

    const newContact = {
      id: nanoid(),
      firstName,
      secondName,
    }

    this.setState(prev => ({
      contacts: [...prev.contacts, newContact],
      firstName: "",
      secondName: "",
      isModal: false,
    })) 
  }

  handleDelete = (contactsid) => {
    this.setState((prev) => ({
      contacts: prev.contacts.filter(contact => contact.id !== contactsid)
    }))
  }

  render(){
    const {isModal, firstName, secondName, contacts} = this.state
    
    return(
      <div>
        <Title/>
        <OpenForm openModal={this.ToggleModal}/>
        {isModal && (
          <Form 
          closeModal={this.ToggleModal}
          firstName={firstName}
          secondName={secondName}
          onChange={this.handleChangeInput}
          onSubmit={this.handleSubmit}
          />
        )}

        <Contacts 
        contacts={contacts}
        onDelete={this.handleDelete}
        />
      </div>
    )
  }
}


export default App
