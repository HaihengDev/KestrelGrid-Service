import type {ReactElement} from "react";
import {Route, Routes} from 'react-router-dom';
import {type IRoute, routes} from "../config/Routes.tsx";

export default function AppRouter(): ReactElement {
    return <Routes>
        {routes.map((route: IRoute): ReactElement => (
            <Route
                key={route.path}
                {...route}
            />
        ))}
    </Routes>
}