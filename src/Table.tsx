import type { Task } from './types'

type TableProps = {
    tasks: Task[]
    deleteTask: (id: number) => void
}

export default function Table({ tasks, deleteTask }: TableProps) {
    return (
        <div className="relative overflow-x-auto bg-white shadow-xs rounded border border-gray-200">
            <table className="w-full text-sm text-left rtl:text-right text-body">
                <thead className="bg-white border-b border-gray-200">
                    <tr>
                        <th scope="col" className="px-6 py-3 font-medium">
                            ID
                        </th>
                        <th scope="col" className="px-6 py-3 font-medium">
                            Name
                        </th>
                        <th scope="col" className="px-6 py-3 font-medium">
                            Status
                        </th>
                        <th scope="col" className="px-6 py-3 font-medium">
                            Actions
                        </th>
                    </tr>
                </thead>
                <tbody>
                    {tasks.map(task => (
                        <tr className="odd:bg-gray-100 even:bg-white border-b border-gray-200" key={task.id}>
                            <td className="px-6 py-4">{task.id}</td>
                            <td className="px-6 py-4">{task.name}</td>
                            <td className="px-6 py-4">{task.status ? 'Completed' : 'Pending'}</td>
                            <td className="px-6 py-4">
                                <button className="text-blue-500 hover:text-blue-700 mr-2">Edit</button>
                                <button onClick={() => deleteTask(task.id)} className="text-red-500 hover:text-red-700">Delete</button>
                            </td>
                        </tr>
                    ))}

                </tbody>
            </table>
        </div>
    )
}