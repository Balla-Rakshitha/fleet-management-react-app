import{
    BrowserRouter, Routes, Route, Navigate
}
from "react-router-dom";
import{
    useState
}
from"react";
import Login from"./Login";
import Admin from"./Admin";
export default function App() {
    const [auth, setAuth] = useState(false);

    return ( 
        <BrowserRouter>
            <Routes>
                <Route path="/login" element={<Login setAuth={setAuth} />} />
                <Route path="/admin" element={<Admin />} />
                <Route path="*" element={<Navigate to="/login" />} />
            </Routes>
        </BrowserRouter>
    );
}