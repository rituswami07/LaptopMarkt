import { createBrowserRouter } from "react-router";
import Layout from "./assets/components/Layout";
import LandingPage from "./Pages/LandingPage";
import Login from "./Pages/Login";
import Register from "./Pages/Register";
import Notfound from "./Pages/Notfound";
import LaptopServices from "./Pages/laptop/LaptopServices";
import LaptopSpares from "./Pages/laptop/LaptopSpares";
import LaptopSales from "./Pages/laptop/LaptopSales";
import Counter from "./assets/components/Counter";
import UseEffectDemo from "./assets/components/UseEffectDemo";

const router=createBrowserRouter([
{
    path: "/",
    element:<Layout/>,
    children:[
        {
            path: "",
            index:true,
            element: <LandingPage/>
        },
        {
            path: "laptop-services",
            element: <LaptopServices />
        },
        {
            path: "laptop-spares",
            element: <LaptopSpares />
        },
        {
            path: "laptop-sales",
            element: <LaptopSales />
        },
        
         {
            path: "login",
            element: <Login/>
        },


         {
            path: "register",
            element: <Register/>
        },

        {
            path: "counter",
            element: <Counter/>
        },
         {
            path: "UseEffectDemo",
            element: <UseEffectDemo/>
        },

         {
            path: "*",
            element: <Notfound/>
        }
    ]
}
]);

export default router;