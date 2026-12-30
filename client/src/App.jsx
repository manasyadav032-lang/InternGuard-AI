import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Navbar from "./components/Navbar";
import Analyzer from "./pages/Analyzer";
import History from "./pages/History";
import About from "./pages/About";
import Footer from "./components/Footer";
import { AuthProvider } from "./context/AuthContext";
import Login from "./pages/Login";
import Register from "./pages/Register";
import ProtectedRoute from "./components/ProtectedRoute";


function App() {
    return (
        <BrowserRouter>
        <AuthProvider>
            
            <Navbar />

            <Routes>
                <Route path="/" element={<Home />} />

                <Route
    path="/analyzer"
    element={
        <ProtectedRoute>
            <Analyzer />
        </ProtectedRoute>
    }
/>

                <Route
    path="/history"
    element={
        <ProtectedRoute>
            <History />
        </ProtectedRoute>
    }
/>
                <Route path="/about" element={<About />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
            </Routes>
             <Footer />
             </AuthProvider>
        </BrowserRouter>
        
    );
}

export default App;