import './App.css';
import createRouter from "./router/router.tsx";
import {RouterProvider} from "react-router-dom";

function App() {
    const router = createRouter();
    return <RouterProvider router={router}/>;
}

export default App
