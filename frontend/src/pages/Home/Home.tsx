import {useAuth} from "../../hooks/useAuth";
import {useNavigate} from "react-router-dom";

const Home = () => {
    const user = useAuth();
    const navigate = useNavigate();

    if (!user) {
        return <div>Please login</div>;
    }

    const onClickMenu = () => {
        navigate("/menu")
    }

    return <div className="d-flex flex-column justify-content-center align-items-center vh-100">
        <h1>Welcome, {user.sub}</h1>
        <h3>Recently ordered</h3>
        <h3>We recommend</h3>
        <h3 onClick={onClickMenu}>Menu</h3>
    </div>
}

export default Home;
