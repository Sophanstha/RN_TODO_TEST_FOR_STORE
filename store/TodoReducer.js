export function TodoReducer(prevState,action){
    switch (action.type) {
        case "ADD":{
        //    case "ADD": {
      return [action.todo, ...(prevState || [])];
    // }
        }
        case "REMOVE":{
            const newList = prevState.filter((item)=> item.id != action.todo.id)
            return newList
        }
        case "COMPLETE":{
            const newList = prevState.map((todo)=>{
                if(todo.id === action.todo.id){
                    return action.todo
                }else{
                    return todo
                }
            })
            return newList;
        }
        case "INIT_STATE":{
              console.log("initial state");
      return []; // must be empty array, not null
        }
        default:

            console.log("error in useReducer action type");
            
    }

}