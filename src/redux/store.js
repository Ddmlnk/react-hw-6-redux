import { combineReducers, createStore } from "redux"
import { filterReducer } from "./filterSlice"
import { contactsReduser } from "./ContactsSlice"

const rootReducer = combineReducers({
    contacts:contactsReduser, 
    filter:filterReducer
    })

export const store = createStore( rootReducer)