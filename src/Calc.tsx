import { useState } from "react"

export default function Calc() {
    const [ a, setA ] = useState('')
    const [ b, setB ] = useState('')
    const [ result, setResult ] = useState<number>()

    const calculate = (op: '+' | '-' | '*' | '/') => {
        const numA = parseInt(a)
        const numB = parseInt(b)
        
        switch (op) {
            case '+':
                setResult(numA + numB)
                break
            case '-':
                setResult(numA - numB)
                break
            case '*':
                setResult(numA * numB)
                break
            case '/':
                setResult(numB === 0 ? NaN : numA / numB)
                break
        }
    }

    return (
        <div>
            <div className="flex mb-6 space-x-4">
                <input type="number" value={a} onChange={(e) => setA(e.target.value)} className="bg-gray-50 border border-gray-400 text-sm rounded focus:outline-blue-600 block w-full px-3 py-2.5 shadow-xs placeholder:text-body"></input>
                <input type="number" value={b} onChange={(e) => setB(e.target.value)} className="bg-gray-50 border border-gray-400 text-sm rounded focus:outline-blue-600 block w-full px-3 py-2.5 shadow-xs placeholder:text-body"></input>
            </div>
            <div className="flex space-x-4 mb-6">
                <button onClick={() => calculate('+')} className='text-white box-border border border-transparent bg-blue-500 hover:bg-blue-600 focus:outline-4 focus:-outline-offset-1 focus:outline-blue-600 active:bg-blue-700 shadow-xs font-medium leading-5 rounded text-sm px-4 py-2.5'>+</button>
                <button onClick={() => calculate('-')} className='text-white box-border border border-transparent bg-blue-500 hover:bg-blue-600 focus:outline-4 focus:-outline-offset-1 focus:outline-blue-600 active:bg-blue-700 shadow-xs font-medium leading-5 rounded text-sm px-4 py-2.5'>-</button>
                <button onClick={() => calculate('*')} className='text-white box-border border border-transparent bg-blue-500 hover:bg-blue-600 focus:outline-4 focus:-outline-offset-1 focus:outline-blue-600 active:bg-blue-700 shadow-xs font-medium leading-5 rounded text-sm px-4 py-2.5'>*</button>
                <button onClick={() => calculate('/')} className='text-white box-border border border-transparent bg-blue-500 hover:bg-blue-600 focus:outline-4 focus:-outline-offset-1 focus:outline-blue-600 active:bg-blue-700 shadow-xs font-medium leading-5 rounded text-sm px-4 py-2.5'>/</button>
            </div>
            <p>{result}</p>
        </div>
    )
}