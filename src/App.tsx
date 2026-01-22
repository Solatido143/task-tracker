import './App.css'

function App() {
  return (
    <div>
      <div className='mb-6'>
        <input type='text' placeholder='Enter task' className='bg-gray-50 border border-gray-400 text-sm rounded focus:outline-blue-600 block w-full px-3 py-2.5 shadow-xs placeholder:text-body'></input>
      </div>
      <button className='text-white box-border border border-transparent bg-blue-500 hover:bg-blue-600 focus:outline-4 focus:-outline-offset-1 focus:outline-blue-500 active:bg-blue-700 shadow-xs font-medium leading-5 rounded text-sm px-4 py-2.5'>Add task</button>
    </div>
  )
}

export default App
