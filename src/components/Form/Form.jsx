import { Component } from "react";
import './Form.style.css';

class Form extends Component {
  render() {
    const {firstName, secondName, closeModal, onChange, onSubmit} = this.props
    return (
      <div>
        <div>
       <form 
       className="contact-form"
       onSubmit={onSubmit}
       >

        <button 
        type="button" 
        className="close-button" 
        onClick={closeModal}
        >
            x
        </button>
        
        <input 
        className="contact-input" 
        type="text" 
        name="firstName"
        value={firstName}
        onChange={onChange}
        />
        
        <input 
        className="contact-input" 
        type="text" 
        name="secondName"
        value={secondName}
        onChange={onChange}
        />

        <button 
        className="contact-button" 
        type="submit">
          Відправити
        </button>
       </form>
        </div>
      </div>
    );
  }
}


export default Form