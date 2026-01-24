import { useState } from "react";
import type { Task } from "./types";

interface Props {
    addTask: (task: Task) => void;
}

export default function TaskForm({ addTask }: Props) {
    const [input, setInput] = useState('')

    const handleAddTask = () => {
        if (input.trim() === '') return;
        addTask({ id: Date.now(), name: input.trim(), status: false});
        setInput('');
    };

    return (
        <div className="flex flex-col md:flex-row mx-auto bg-white mb-6">
            <div className='mb-6 md:flex-1 md:mr-4 md:mb-0'>
                <input
                    type='text'
                    placeholder='Enter task'
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    className='bg-gray-50 border border-gray-400 text-sm rounded focus:outline-blue-600 block w-full px-3 py-2.5 shadow-xs placeholder:text-body'>
                </input>
            </div>
            <button
                onClick={handleAddTask}
                className='text-white box-border border border-transparent bg-blue-500 hover:bg-blue-600 focus:outline-4 focus:-outline-offset-1 focus:outline-blue-600 active:bg-blue-700 shadow-xs font-medium leading-5 rounded text-sm px-4 py-2.5'>
                Add task
            </button>
        </div>
    )
}