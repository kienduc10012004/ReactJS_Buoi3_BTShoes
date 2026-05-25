import React from 'react'
import { ProductItem } from './ProductItem'

export const ProductList = (props) => {
  const { data, handlePrdDetail, handeAddToCart } = props

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {data.map((item) => (
        <ProductItem
          key={item.id}
          item={item}
          handlePrdDetail={handlePrdDetail}
          handeAddToCart={handeAddToCart}
        />
      ))}
    </div>
  )
}