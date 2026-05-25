import React from 'react'

const Header = (props) => {
  const { cart } = props

  const totalQuantity = cart.reduce((total, item) => {
    return total + item.cartQuantity
  }, 0)

  return (
    <header className="bg-white shadow-md fixed top-0 left-0 right-0 z-50 border-b border-slate-300 mb-10 relative">
      <div className="container mx-auto px-4 py-4 flex flex-col sm:flex-row gap-4 sm:gap-0 justify-between items-center">
        <h1 className="text-3xl md:text-4xl font-bold text-orange-500">
          KineShoes
        </h1>

        <button
          data-bs-toggle="modal"
          data-bs-target="#product-cart-modal"
          className="btn btn-success relative"
        >
          Giỏ hàng

          <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs w-6 h-6 rounded-full flex items-center justify-center font-bold"> {totalQuantity} </span>
        </button>
      </div>
    </header>
  )
}

export default Header