import React from 'react'
import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom' 

const Counter = () => {
    const [count, setCount] = useState(0)
    const [message, setMessage] = useState("")

    function handle() {
        setCount(count - 1);
        if (count === 0) {
            setCount(0);
        }
    }

    useEffect(() => {
        if (count === 10) {
            setMessage("Gerter Than 9");
        } else {
            setMessage("");
        }
    }, [count])

    return (
        <div className="flex justify-center items-center ">
            <div className="flex justify-center items-center flex-col gap-5 border md:w-90 md:h-80" >
                <p className="text-7xl">😄</p>
                <p className="text-4xl">{count}</p>
                <p className="h-10 text-2xl">{message}</p>
                <div className="flex justify-center items-center gap-3">
                <button 
                 onClick={() => setCount(count + 1)}
                 className=" px-5 py-1 rounded-full bg-green-500 text-white"
                > 
                 Incrise 
                </button>
                <button 
                 onClick={handle}
                 className=" px-4 py-1 rounded-full bg-gray-500 text-white"
                >
                Decrement
                </button>
                <button 
                 onClick={() => setCount(0)}
                 className=" px-5 py-1 rounded-full bg-red-500 text-white"
                >
                 Reset
                </button>
                </div>
                <Link to="/cards">Student Cards</Link>
            </div>
        </div>
    )
}

export default Counter
