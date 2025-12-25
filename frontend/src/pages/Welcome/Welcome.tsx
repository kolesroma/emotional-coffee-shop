import {useNavigate} from 'react-router-dom';

const Welcome = () => {
    const navigate = useNavigate();

    return <div className="d-flex flex-column justify-content-center align-items-center vh-100">
        <button type="button" className="btn btn-primary btn-lg" onClick={() => navigate('/login')}>Log in</button>
        <button type="button" className="btn btn-secondary btn-lg" onClick={() => navigate("/register")}>Register
        </button>
    </div>
}

export default Welcome;