import { Routes, Route } from 'react-router-dom'
import Home from './components/Home.jsx'
import NavBar from './components/NavBar.jsx'
import ProductListing from './components/ProductListing.jsx'
import ProductDetails from './components/ProductDetails.jsx'
import AddProduct from './components/AddProduct.jsx'
import EditProduct from './components/EditProduct.jsx'

function App() {
  return (
    <>
    <NavBar />
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/products" element={<ProductListing />} />
      <Route path="/product/:id" element={<ProductDetails />} />
      <Route path="/add-product" element={<AddProduct />} />
      <Route path="/edit-product/:id" element={<EditProduct />} />
    </Routes>
    </>
  );
}

export default App;