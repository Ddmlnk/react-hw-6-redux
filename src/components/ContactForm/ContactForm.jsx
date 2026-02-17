import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import css from './ContactForm.module.css'
import { newUser } from "../../redux/ContactsSlice";
import { useDispatch } from "react-redux";
import { nanoid } from "nanoid";

const validationSchema = Yup.object().shape({
  name: Yup.string()
    .min(3, "Занадто коротке!")
    .max(50, "Занадто довге!")
    .required("Обов'язкове поле"),
  number: Yup.string()
    .min(3, "Занадто коротке!")
    .max(50, "Занадто довге!")
    .required("Обов'язкове поле"),
});

export default function ContactForm() {
    const dispatch =useDispatch()
    

    const handleSubmit = (values, actions) => {
        dispatch(newUser({
            id: nanoid(), 
            name:values.name, 
            number:values.number}))
        actions.resetForm(); 
    };

  return (
    <div>
         <Formik
      initialValues={{ name: "", number: "" }}
      validationSchema={validationSchema}
      onSubmit={handleSubmit}
    >
      <Form className={css.form}>
        <label htmlFor="name">Name</label>
        <Field type="text" name="name" id="name" />
        <ErrorMessage className={css.errorMessage} name="name" component="span"  />
        <label htmlFor="number">Number</label>
        <Field type="text" name="number" id="number" />
        <ErrorMessage className={css.errorMessage} name="number" component="span"  />
        <button type="submit">Add contact</button>
        
      </Form>
    </Formik>
    

    </div>

       


    
  );
}