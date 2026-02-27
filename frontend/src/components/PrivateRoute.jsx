import { Navigate, Outlet } from 'react-router-dom';
import { useSelector } from 'react-redux';

const PrivateRoute = ({ roles }) => {
    const { user } = useSelector((state) => state.auth);

    if (!user || !user.token || !user.user || !user.user.role) {
        return <Navigate to="/login" />;
    }

    if (roles && !roles.includes(user.user.role)) {
        return <Navigate to="/" />;
    }

    return <Outlet />;
};

export default PrivateRoute;
