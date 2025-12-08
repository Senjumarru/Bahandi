import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../util/AuthContext";
import "../assets/css/authform.css";

function AuthForm({ mode = "login" }) {
    const navigate = useNavigate();
    const { login, register } = useAuth();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState("");

    const isLoginMode = mode === "login";

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage("");
        setLoading(true);

        try {
            const action = isLoginMode ? login : register;
            const result = await action(email, password);

            if (result.success) {
                setMessage(isLoginMode ? "Успешный вход" : "Успешная регистрация");
                navigate("/");
            } else {
                setMessage(`Ошибка: ${result.error}`);
            }
        } catch (err) {
            setMessage("Произошла ошибка, попробуйте снова");
        }

        setLoading(false);
    };

    return (
        <div className="auth-form-container">
            <h2>{isLoginMode ? "Авторизация" : "Регистрация"}</h2>

            <form onSubmit={handleSubmit}>
                <div>
                    <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Введите email..."
                        required
                    />
                </div>

                <div>
                    <input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Введите пароль..."
                        required
                    />
                </div>

                <button type="submit" disabled={loading}>
                    {loading ? "Загрузка..." : isLoginMode ? "Войти" : "Зарегистрироваться"}
                </button>
            </form>

            {message && <p className="auth-message">{message}</p>}
        </div>
    );
}

export default AuthForm;
