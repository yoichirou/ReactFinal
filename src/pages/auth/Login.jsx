import { useNavigate } from 'react-router-dom';
import './Login.css'
import { useAuth } from '../../contexts/AuthContext';

export default function LoginPage() {
    const navigate = useNavigate();
    const { login } = useAuth();

    async function handleSubmit(event) {

        event.preventDefault();

        const formData = new FormData(event.target);
        const { email, password } = Object.fromEntries(formData.entries());

        const success = await login({ email, password });


        if (success) {
            navigate('/')
        } else {
            alert('User com dados inválidos!')
        }
    }



    return (
        <form className="login-form painel mb-2" onSubmit={handleSubmit}>
            <input className="login-input " type="email" name="email" placeholder="Email" required />
            <input className="login-input " type="password" name="password" placeholder="Password" required />
            <button className="login-button " type="submit">Entrar</button>
        </form>

    );
}
