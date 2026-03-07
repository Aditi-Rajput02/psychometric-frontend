import './App.css';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import PrivateRoute from './components/PrivateRoute';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import TestList from './pages/TestList';
import TestDetail from './pages/TestDetail';
import Results from './pages/Results';
import AdminTests from './pages/AdminTests';
import FAQ from './pages/FAQ';
import AssessmentFlow from './components/AssessmentFlow';

function App() {
  return (
    <AuthProvider>
      <Router>
        <Navbar />
        <div className="container">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/faq" element={<FAQ />} />
            <Route path="/dashboard" element={<PrivateRoute><Dashboard /></PrivateRoute>} />
            <Route path="/assessment" element={<PrivateRoute><AssessmentFlow /></PrivateRoute>} />
            <Route path="/tests" element={<PrivateRoute><TestList /></PrivateRoute>} />
            <Route path="/tests/:id" element={<PrivateRoute><TestDetail /></PrivateRoute>} />
            <Route path="/results" element={<PrivateRoute><Results /></PrivateRoute>} />
            <Route path="/admin/tests" element={<PrivateRoute><AdminTests /></PrivateRoute>} />
          </Routes>
        </div>
        <Footer />
      </Router>
    </AuthProvider>
  );
}

export default App;
