import {
    useState, useRef, useEffect
}
from "react";
import {
    useNavigate
}
from "react-router-dom";
export default function Login({ setAuth }) {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();
    const emailRef = useRef(null);
    useEffect(() => emailRef . current. focus(), []);
    const login = (e) => {
 if (email === "admin@gmail.com" && password === "admin1234") {
            alert("Login Successful");
            setAuth(true);
            navigate("/admin");
        } else
            alert(" Wrong email or password");
    };
    return (
        <>
        < input ref={emailRef}
        placeholder="Email"
        onChange={e => setEmail(e.target.value)} / >
            <input type =" password" placeholder=" password" onChange={e=>setPass(e.target.value)} />
            <button onClick ={ login}> Login</button>
            </>
            );
  }