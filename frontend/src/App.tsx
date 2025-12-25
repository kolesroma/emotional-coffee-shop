import {BrowserRouter, Route, Routes} from "react-router-dom";
import React from 'react';
import Welcome from "./pages/Welcome/Welcome";
import Login from "./pages/Login/Login";
import Register from "./pages/Register/Register";
import Home from "./pages/Home/Home";
import {ToastContainer} from "react-toastify";
import Menu from "./pages/Menu/Menu";
import EmotionAnalyze from "./pages/Emotion/EmotionAnalyze";
import EmotionStats from "./pages/Emotion/EmotionStats";
import ExtendedEmotionalProfile from "./pages/Client/ExtendedEmotionalProfile";

function App() {
    return <>
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Welcome/>}/>
                <Route path="/login" element={<Login/>}/>
                <Route path="/register" element={<Register/>}/>
                <Route path="/home" element={<Home/>}/>
                <Route path="/menu" element={<Menu/>}/>
                <Route path="/emotion/analyze" element={<EmotionAnalyze/>}/>
                <Route path="/emotion/stats/day" element={<EmotionStats/>}/>
                <Route path="/client/:id/extended-emotional-profile" element={<ExtendedEmotionalProfile/>}/>
            </Routes>
        </BrowserRouter>
        <ToastContainer position="bottom-right" autoClose={3000}/>
    </>
}

export default App;
