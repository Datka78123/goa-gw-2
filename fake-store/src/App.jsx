import { BrowserRouter, Routes, Route } from "react-router-dom"
import { useState } from "react"

import NotFoundPage from "./pages/NotFoundPage"
import HomePage from "./pages/HomePage"
import CategoryPage from "./pages/CategoryPage"

import Detail from "./pages/itemsdetail2.0"
import Footer from "./components/Footer"
import Header1 from "./components/header2.0"
import Cart from "./pages/cartpage"
import Favourites from "./pages/favourites"
import CashoutPage from "./pages/payup"

import SignUp from "./pages/signup"
import Login from "./pages/login"


function App() {
  const [language, setLanguage] = useState(false)

  return (
    <BrowserRouter>
    <Header1 />

      <Detail />

      <main className="relative w-full h-auto my-22">
        <Routes>

          <Route path="/" element={<HomePage language={language} />} />

          <Route path="/product/:id" element={<Detail />} />
          <Route path="/category/:category" element={<CategoryPage language={language} />} />
          
          <Route path="/wishlist" element={<Favourites />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/cashout" element={<CashoutPage />} />

          <Route path="/signup" element={<SignUp />} />
          <Route path="/login" element={<Login />} />
          
          <Route path="*" element={<NotFoundPage language={language} />} />

        </Routes>
      </main>

      <Footer language={language} />
    </BrowserRouter>
  )
}

export default App
