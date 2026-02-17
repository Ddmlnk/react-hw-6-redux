

export const searchUser = (userName)=>{
    return {
        type: "filtered/searchUser",
        payload: userName
    }
}




export const filterReducer = (state={name: ""}, action)=>{
    switch(action.type){
       case "filtered/searchUser":
      return {
        ...state,
        name: action.payload // Оновлюємо безпосередньо поле name
      };

        default:
            return state
    }
}