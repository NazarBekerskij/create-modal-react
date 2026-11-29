import ContactsItem from "../ContactsItem/ContactsItem"

function ContactsList ({contacts, onDelete}) {
    return (
        <ul>
            {contacts.map((item) => (
                <ContactsItem key={item.id}  {...item} onDelete={onDelete}/>
            ))}
        </ul>
    )
}

export default ContactsList