"use client";

import { useState, useEffect } from "react";

export default function Counter() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    
    if (count !== 0 && count % 10 === 0) 
    {
      alert(`The number ${count} is divisible by 10!`);
    }

  }, [count]); 

  const increment = () => {
    setCount(count + 1);
  };

  const decrement = () => {
    setCount(count - 1);
  };

  const reset = () => {
    setCount(0);
  };

  return (
    <div className="bg-blue-600 rounded-xl p-8 text-white">
      <h2 className="text-2xl font-bold text-center mb-6">Counter Demo</h2>
      
      <div className="text-8xl font-bold text-center mb-7">
        {count}
      </div>
      
      <div className="flex justify-center gap-7">
        <button onClick={decrement} className="bg-blue-300 hover:bg-blue-100 text-black font-bold py-2 px-6 rounded-lg transition-colors">
          -
        </button>
        
        <button onClick={reset} className="bg-blue-300 hover:bg-blue-100 text-black font-bold py-2 px-6 rounded-lg transition-colors">
          Reset
        </button>
        
        <button onClick={increment} className="bg-blue-300 hover:bg-blue-100 text-black font-bold py-2 px-6 rounded-lg transition-colors">
          +
        </button>
      </div>
      
      <p className="text-center text-sm mt-4 opacity-80">
        Alert when number is divisible by 10
      </p>
    </div>
  );
}