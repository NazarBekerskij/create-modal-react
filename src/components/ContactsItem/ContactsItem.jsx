function ContactsItem(item) {
  return (
    <li>
      <p>{item.firstName}</p>
      <p>{item.secondName}</p>
      <p>{item.tel}</p>
      <p>{item.email}</p>
      <button type="button" onClick={() => item.onDelete(item.id)}>Delete</button>
    </li>
  );
}

export default ContactsItem;
