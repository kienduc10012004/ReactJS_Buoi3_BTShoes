import React from 'react'

export const ProductDetail = (props) => {
  const { product, isOpen, setIsOpen, handlePrdDetail, handeAddToCart} = props

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black/50 z-[60] flex items-center justify-center px-4">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-[500px] max-h-[90vh] overflow-y-auto p-5 md:p-6 relative">
        <button
          className="absolute top-3 right-3 px-3 py-1 bg-red-500 text-white rounded-lg font-bold hover:bg-red-600 duration-300"
          onClick={() => {
            setIsOpen(false)
          }}
        >
          X
        </button>

        <h2 className="text-2xl md:text-3xl font-bold mb-3 text-orange-500">
          Product Detail
        </h2>

        <h3 className="text-xl md:text-2xl font-semibold text-slate-800 pr-10">
          {product.name}
        </h3>

        <div className="flex justify-center border border-slate-300 rounded-lg mt-4 p-4">
          <img
            src={product.image}
            alt={product.name}
            className="w-full max-w-[280px] object-contain"
          />
        </div>

        <p className="text-lg md:text-xl mt-3">
          Price: <span className="text-red-500 font-semibold">{product.price}$</span>
        </p>

        <p className="text-lg mt-2">
          Size: {product.sizes.join(', ')}
        </p>

        <p className="text-base md:text-lg mt-2 text-slate-500">
          <i>{product.description}</i>
        </p>

        <div className="flex gap-3">
            <button className='btn btn-primary' onClick={() => {
              alert("Đã mua!")
            }}>Mua</button>
            <button className='btn btn-success' onClick={() => {
            handeAddToCart(product)
          }}>Thêm giỏ hàng</button>
        </div>
      </div>
    </div>
  )
}