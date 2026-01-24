import { useState } from 'react'
import TaskForm from './TaskForm'
import Table from './Table'
import type { Task } from './types'
import Calc from './Calc'

function App() {
  const [tasks, setTasks] = useState<Task[]>([])

  const addTask = (task: Task) => {
    setTasks([...tasks, task]);
  }

  const deleteTask = (id: number) => {
    setTasks(tasks.filter((task) => task.id !== id));
  }

  return (
    <Calc />
  )

  return (
    <div className="max-w-4xl mx-auto p-4">
      <h2>Task Tracker</h2>
      <TaskForm addTask={addTask} />
      <Table tasks={tasks} deleteTask={deleteTask} />
    </div>
  )
}

export default App
