import Contact from '../Contact/Contact'
// import css from './ContactList.module.css'
import { useSelector } from 'react-redux'

export default function ContactList (){
    const contactsData = useSelector((state)=> state.contacts.items)
    const filteredName = useSelector((state)=>state.filter.name)
 
    const visibleContacts = contactsData.filter((item) =>
        item.name.toLowerCase().includes(filteredName.toLowerCase()));
    

    return (
  <div>
    <ul>
      {visibleContacts.map((item) => (
        <li key={item.id}>
          <Contact item={item} />
        </li>
      ))}
    </ul>
    <p>{filteredName}</p>
  </div>
);
}
