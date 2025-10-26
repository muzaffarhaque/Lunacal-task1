import {createBrowserRouter, RouterProvider} from "react-router-dom";
import {Home} from './pages';
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.scss'
import { ToastContainer } from 'react-toastify';
function App() {
    const router = createBrowserRouter([
        {
            path: "/",
            element: <Home/>
        }
    ]);
    return (
    <> 
     <RouterProvider router={router}/>
     <ToastContainer /> 
    </>)
}

export default App
