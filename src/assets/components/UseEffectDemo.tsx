import { useEffect, useState } from "react"


const UseEffectDemo = () => {


        // const [num , setNum] = useState(0);
        // const [name, setName] = useState('');
        const [clock, setClockTime] = useState(new Date());
        
        
        // useEffect(() => {
            // console.log("num" , num);
        // }); it will be triggered on every change in state or prop

        // useEffect (() => {
        //   console.log("Component mounted!");
        // }, []); it will run only 1st time when component is mounted


        //  useEffect (() => {
        //  return() => console.log("Component unmounted!");
        // }, []); it will run when component is unmounted



        // useEffect(() =>
        // {
        //   console.log('num = ', num, "name :", name);
        // }, [num]);
    
        //  useEffect(() =>
        // {
        //   console.log('num = ', num);
        // }, [num ,name]);
    
        useEffect (() => {
           const clockRefernce = setInterval(() => {
              const now = new Date();
              console.log(now);
                setClockTime(now)
            }, 1000);

            return () => clearInterval(clockRefernce);
        },[]);

  return (
    <div className="text-center py-2">
      <h1 className="text-3xl">{clock.toString()}</h1>
        {/* <h1>Num :{num} Name : {name}</h1>

        <button className="btn btn-primary"
           onClick={() => setNum(num + 1)}>Increment</button>
           <input type="text" onChange={(e) => setName(e.target.value)}
           className="border" /> */}
    </div>
  )
}

export default UseEffectDemo;