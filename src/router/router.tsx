import {createBrowserRouter, type RouteObject} from "react-router-dom";
import GamePage from "../../components/game-page.tsx";
import Root from "./root.tsx";

export const routes: RouteObject[] = [
    {
        path: '/',
        element: <Root/>
    },
    {
        path: '/game',
        element: <GamePage/>
    }
];

export default function createRouter() {
    return createBrowserRouter(routes);
};