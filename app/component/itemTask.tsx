import React from 'react'
import { Task, toogleTask } from '../redux/tasksSlice'
import { useDispatch } from 'react-redux'

function ItemTask({task}:{task:Task}) {

  const dispatch = useDispatch() ;

  const realise = () => { 

    console.log("realise")
    dispatch(toogleTask(task.id)) ;

   }

  


  return (
     <li className="flex justify-between gap-x-6 py-5">
            <div className="flex min-w-0 gap-x-4">
              <div className="min-w-0 flex-auto">
                <p className="text-sm/6 font-semibold text-white ">{task.title} {task.completed&&' bg-red-400'}</p>
                <p className="mt-1 truncate text-xs/5 text-gray-400">
                <button type="button"
                      onClick={realise}
                >Réalisé</button>
                </p>
              </div>
            </div>
          
          </li>
  )
}

export default ItemTask