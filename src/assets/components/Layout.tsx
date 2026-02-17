import Navbar from "./Navbar";
import Footer from "./Footer";
import { Outlet, useLocation } from "react-router";
import { ToastContainer } from "react-toastify";

function Layout(){

        const location = useLocation();
        return <>

        <ToastContainer/>

             <Navbar/>
             <Outlet/>
             {
                     location.pathname!=="/login" && <Footer/>
             }

        </>;
};

export default Layout;