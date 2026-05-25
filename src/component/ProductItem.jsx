import React from 'react'

export const ProductItem = (props) => {
  const { item, handlePrdDetail, handeAddToCart } = props

  return (
    <div className="bg-white rounded-xl shadow-md border border-slate-200 p-5 hover:shadow-xl duration-300">
      <div className="h-56 sm:h-64 flex items-center justify-center">
        <img
          src={item.image}
          alt={item.name}
          className="max-h-full w-full object-contain"
        />
      </div>

      <h2 className="text-lg md:text-xl font-bold mt-4 text-slate-800">
        {item.name}
      </h2>

      <p className="text-red-500 text-lg font-semibold mt-1">
        {item.price}$
      </p>

      <div className="flex flex-col sm:flex-row gap-3 mt-4">
        <button
          className="w-full sm:w-auto px-4 py-2 bg-slate-900 text-white rounded-lg hover:bg-slate-700 duration-300"
          onClick={() => {
            handlePrdDetail(item)
          }}
        >
          Detail
        </button>

        <button
          className="w-full sm:w-auto px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 duration-300"
          onClick={() => {
            handeAddToCart(item)
          }}
        >
          Add to cart
        </button>
      </div>
    </div>
  )
}