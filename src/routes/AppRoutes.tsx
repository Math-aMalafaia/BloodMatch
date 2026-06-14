import { BrowserRouter, Routes, Route } from "react-router-dom"; 

import Home from "../pages/Home/Home";
import Donate from "../pages/Donate/Donate";
import Ranking from "../pages/Ranking/Ranking";
import Profile from "../pages/Profile/Profile";

export default function AppRoutes () {
    return (
        <BrowserRouter> 
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/doar" element={<Donate />} />
                <Route path="/ranking" element={<Ranking />} />
                <Route path="/perfil" element={<Profile />} />
            </Routes>
        </BrowserRouter>
    );
}