import { useState } from 'react'
import TaskForm from './TaskForm'
import Table from './Table'
import type { Task } from './types'

function App() {
  const [tasks, setTasks] = useState<Task[]>([])

  const addTask = (task: Task) => {
    setTasks(prev => [...prev, task])
  }

  const deleteTask = (id: number) => {
    setTasks(prev => prev.filter(task => task.id !== id))
  }

  const toggleTask = (id: number) => {
    setTasks(prev =>
      prev.map(task =>
        task.id === id
          ? { ...task, status: !task.status }
          : task
      )
    )
  }

  return (
    <div className="max-w-4xl mx-auto p-4">
      <h2 className='mb-6'>Task Tracker</h2>
      <TaskForm addTask={addTask} />
      <Table 
      tasks={tasks} 
      deleteTask={deleteTask} 
      toggleTask={toggleTask} />
    </div>
  )
}

export default App
