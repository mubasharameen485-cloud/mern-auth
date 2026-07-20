import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/navbar.jsx';
import Footer from './components/footer.jsx';
import Login from './login/page';
import Register from './register/page';
import Home from './components/home.jsx'
import { AuthProvider } from './context/authContext.jsx';




function App() {
  return (
    
        <Router>
          {/* bg-gray-50 ko dark mode mein bg-gray-900 aur text-gray-900 ko dark:text-white kiya gaya hai */}
          <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white flex flex-col transition-colors duration-300">
            <Navbar />

            <main className="flex-grow">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                
                
                  
                
              </Routes>
            </main>

            <Footer />
          </div>
        </Router>
      
  );
}

export default App;