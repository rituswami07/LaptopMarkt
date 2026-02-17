import { useState } from "react";


const Counter = () => {

  // const name: string = "Ritu";
  const [num, setNum] = useState(0);

  // console.log(num, setNum)

  const increment = () => {
    setNum(num + 1);
    // setNum(prev) => prev + 1;
  }

  //  const name: string = "Ritu";
  const [num1, setNum1] = useState(99999);

  // console.log(num, setNum)

  const decrement = () => {
    setNum1(num1 - 1);
    // setNum(prev) => prev + 1;
  }
  return (
    <div className="flex min-h-[70vh] items-center justify-center px-4 my-42">
        {/* <h1>Name: {name}</h1> */}
         <div className="grid gap-8 sm:grid-cols-2 max-w-3xl w-full">

       <div className="rounded-xl border bg-white p-8 text-center shadow-md">
        <h1 className="text-3xl">Num : {num}</h1>

          <button className="bg-amber-500 rounded py-1 px-4 cursor-pointer"
          onClick={increment}
          // onClick={() => increment}
          // onClick={() => setNum(num + 1)}>
            >Increment</button>
       
          </div>
           <div className="rounded-xl border bg-white p-8 text-center shadow-md">
              <h1 className="text-3xl">Num : {num1}</h1>

          <button className="bg-amber-500 rounded py-1 px-4 cursor-pointer"
          onClick={decrement}
          // onClick={() => increment}
          // onClick={() => setNum(num + 1)}>
            >Decrement</button>
          </div> 
    </div>
    </div>
  )
}

export default Counter