import { Route, Routes } from "react-router-dom";
import { routes } from "../util/routes";
import AuthForm from "./AuthForm";

function AppRoute() {
    return (
        <Routes>
            {routes.map((route, index) => {
                const Component = route.element;
                return <Route key={index} path={route.path} element={<Component />} />;
            })}

            <Route path="/login" element={<AuthForm mode="login" />} />
            <Route path="/register" element={<AuthForm mode="register" />} />
        </Routes>
    );
}

export default AppRoute;