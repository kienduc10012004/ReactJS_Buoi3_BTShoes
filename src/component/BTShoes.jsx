import React, { useState } from 'react'
import dataShoes from './data.json'
import Header from './Header'
import Footer from './Footer'
import { ProductList } from './ProductList'
import { ProductDetail } from './ProductDetail'
import ProductCart from './ProductCart'
import Carousel from './Carousel'

const BTShoes = () => {
  const [prDetail, setprdDetail] = useState({})
  const [cart, setCart] = useState([])
  const [isOpen, setIsOpen] = useState(false)

  const handlePrdDetail = (newPrd) => {
    setprdDetail(newPrd)
    setIsOpen(true)
  }

  const handeAddToCart = (prd) => {
    const index = cart.findIndex((item) => item.id === prd.id)

    if (index === -1) {const newPrd = {...prd, cartQuantity: 1,}
      setCart([...cart, newPrd])
    } else {
      const newCart = [...cart]
      newCart[index].cartQuantity += 1
      setCart(newCart)
    }
  }

  const handleDeleteCartItem = (prdId) => {
    const newCart = cart.filter((item) => item.id !== prdId)
    setCart(newCart)
  }

  const handleChangeQuantity = (prdId, value) => {
    const newCart = [...cart]
    const index = newCart.findIndex((item) => item.id === prdId)

    if (index !== -1) {
      newCart[index].cartQuantity += value

      if (newCart[index].cartQuantity < 1) {
        newCart.splice(index, 1)
      }

      setCart(newCart)
    }
  }

  return (
    <div className="min-h-screen bg-slate-100 overflow-x-hidden">
        <Header cart={cart} />
        
        <Carousel/>

        <ProductCart
        cart={cart}
        handleDeleteCartItem={handleDeleteCartItem}
        handleChangeQuantity={handleChangeQuantity}
        />

        <ProductDetail
        product={prDetail}
        isOpen={isOpen}
        setIsOpen={setIsOpen}
        handlePrdDetail={handlePrdDetail}
        handeAddToCart={handeAddToCart}
        />

        <main className="container mx-auto px-4 py-8 md:py-12">
        <h1 className="text-center text-2xl md:text-4xl font-bold mb-8 text-slate-800">
            Danh sách sản phẩm
        </h1>

        <ProductList
            data={dataShoes}
            handlePrdDetail={handlePrdDetail}
            handeAddToCart={handeAddToCart}
        />
        </main>

        <Footer />
    </div>
  )
}

export default BTShoes