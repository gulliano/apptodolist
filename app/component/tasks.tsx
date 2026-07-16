import React from 'react'
import ItemTask from './itemTask'
import { useSelector } from 'react-redux'
import { RootState } from '../redux/store'

function Tasks() {

  // lecture de la liste des taches dans le store 
 const tasks = useSelector((state:RootState) => state.tasks.items)

  return (
       <ul role="list" className="divide-y divide-white/5">
        {
          tasks.map(item =>  <ItemTask key={item.id} task={item} /> )
        }
        
        
        </ul>
  )
}

export default Tasks