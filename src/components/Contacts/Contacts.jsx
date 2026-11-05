import { Component } from "react";
import './Contacts.style.css';

class Contacts extends Component {
    render(){
        const {onDelete} = this.props
        return(
            <div>
            <ul className="contacts-list">
                {this.props.contacts.map(({id, firstName, secondName}) => (
                 <li className="contact-card" key={id}>
                    <p>{firstName}</p>
                    <p>{secondName}</p>
                    <button   className="delete-button" type="button" onClick={() => onDelete(id)}>видалити</button>
                 </li>
                ))}
            </ul>
            </div>
        )
    }
}

export default Contacts