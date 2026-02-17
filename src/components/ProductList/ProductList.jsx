import React from 'react'
import ProductCard from '../ProductCard/ProductCard'
import './ProductList.css'

export default function ProductList({items}){
  return (
    <div className="product-list">
      {items && items.map((p)=>(
        <ProductCard key={p.id} p={p} />
      ))}
    </div>
  )
}
