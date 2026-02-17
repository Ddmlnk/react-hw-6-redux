import { lazy } from "react"
import ContactList from "./ContactList/ContactList"

const SearchBox = lazy (()=> import('./SearchBox/SearchBox'))
const ContactForm = lazy (()=> import('./ContactForm/ContactForm'))
export default function App() {
  

  return (
    <>
     <h1>hello world</h1>
     <ContactForm></ContactForm>
     <SearchBox></SearchBox>
     <ContactList></ContactList>
    </>
  )
}