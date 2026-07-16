
import { createSlice, nanoid } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'


// Define a type for the slice state
export interface Task { // la tache
  id : string ;
  title : string;
  completed : boolean ;
}
 interface Tasks { // les taches
  items : Task[] ; // Tableau de Tache
 }

// Define the initial state using that type
const initialState: Tasks = {
  items : [{id : '1235ab' , title : 'Faire le repas' , completed:false},
           {id : '35ab' , title : 'Faire le bien' , completed:false}, 
  ]
}

export const tasksSlice = createSlice({
  name: 'tasks',
  // `createSlice` will infer the state type from the `initialState` argument
  initialState,
  reducers: {
    // Ajouter une tache
    addTask:( state, actions:PayloadAction<string> ) => {
     
      console.log("actions" , actions.payload)

      const newTask:Task = {id: nanoid() , title: actions.payload , completed:false }
      
      //console.log("newTask" , newTask)
      
      state.items.unshift(newTask)

    },
    //Modifier une tache
    toogleTask : (state, actions:PayloadAction<string> ) => {

      const task = state.items.find(task=> task.id === actions.payload)

      if(task){
        task.completed = !task.completed 
      }

    },
    // Supprimer un tache 
    removeTask :() => {
      
    }
    
  },
})

export const { addTask, toogleTask, removeTask } = tasksSlice.actions



export default tasksSlice.reducer