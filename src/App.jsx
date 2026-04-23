import { Routes, Route } from 'react-router-dom';
import Login from './Login';
import Home from './Home';
import Customers from './Customers';
import Products from './Products';

function App() {
  return (
    // <Router> tegini bu yerdan o'chirib tashlang!
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/home" element={<Home />} />
      <Route path="/customers" element={<Customers />} />
      <Route path="/products" element={<Products />} />
    </Routes>
  );
}

export default App;