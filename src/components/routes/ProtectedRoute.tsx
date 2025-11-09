import { useSelector } from "react-redux";
import { Navigate,Outlet, useLocation } from "react-router-dom";
import type { RootState } from "../../redux/store";

const ProtectedRoute = () => {
    const user = useSelector((state: RootState) => state.auth.user);
    const location = useLocation();

    if (!user) {
        return <Navigate to="/login" state={{ from: location }} replace />;
    }

    // Logged in
    return <Outlet />;
};

export default ProtectedRoute;
