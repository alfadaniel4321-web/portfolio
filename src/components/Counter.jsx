import React, { useState,useEffect } from "react";

function Counter() {
  const [count, setCounter] = useState(0);
  const[value,newvalue]=useState("");
  useEffect(()=>
  {
     console.log("count changed",count);
  }, [count]);
  function Increment() {
    if (count >= 20) {
      console.log("The count is above 20");
    } else {
        setCounter(count + Number(value));
    }
  }
  function Decrement() {
    if (count > 0) {
      setCounter(count - Number(value ));
    }
  }

  function Reset() {
    setCounter(0);
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#021b12] via-[#0b3d2e] to-[#163c2d] px-4">
      
      <div className="w-full max-w-sm backdrop-blur-lg bg-white/10 border border-white/10 rounded-3xl p-10 shadow-2xl text-center">
        
        {/* Title */}
        <h1 className="text-3xl font-black text-emerald-300 mb-8">
          Counter App
        </h1>
        <input
          type="number"
          placeholder="Enter number"
          value={value}
          onChange={(e) => newvalue(e.target.value)}
          className="w-full mb-4 p-3 rounded-xl text-white"
        />
        {/* Counter */}
        <div className="text-7xl font-black text-white mb-10">
          {count}
        </div>

        {/* Buttons */}
        <div className="flex flex-col gap-4">
          
          <button
            onClick={Increment}
            className="py-3 rounded-2xl bg-emerald-400 text-black font-bold text-lg hover:scale-105 transition duration-300"
          >
            Increment
          </button>

          <button
            onClick={Decrement}
            className="py-3 rounded-2xl bg-white/10 border border-white/10 text-white font-bold text-lg hover:bg-white/20 transition duration-300"
          >
            Decrement
          </button>

          <button
            onClick={Reset}
            className="py-3 rounded-2xl bg-red-400 text-black font-bold text-lg hover:scale-105 transition duration-300"
          >
            Reset
          </button>

        </div>
      </div>
    </div>
  );
}

export default Counter;