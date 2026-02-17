import contactsData from '../contacts.json'
export const newUser = (user) =>{
    return {
        type: "contacts/newUser",
        payload: user

    }
}
export const deleteUser = (userId) =>{
    return{
        type:"contacts/deleteUser",
        payload: userId
    }
}

export const contactsReduser = (state={items: contactsData}, action)=>{
    switch (action.type){
       case "contacts/newUser":
  return {
    ...state,
    items: [...state.items, action.payload] 
  };
        case "contacts/deleteUser":
  return {
    ...state,
    items: state.items.filter((item) => item.id !== action.payload)
  };
        default:
            return state
    }

}