import React from 'react'
import { Link } from 'react-router-dom'
import './ProductCard.css'

export default function ProductCard({p}){
  if(!p) return null

  return (
    <Link to={"/products/"+p.id} className="product-card">
      <div className="product-card__imgwrap">
        <img className="product-card__img" src={p.thumbnail} alt={p.title} />
      </div>

      <div className="product-card__body">
        <div className="product-card__title">{p.title}</div>
        <div className="product-card__meta">{p.category || "—"}</div>

        <div className="product-card__bottom">
          <div className="product-card__price">${p.price}</div>
          <div className="product-card__rating">
            <span className="product-card__star">★</span>
            <span className="product-card__num">{p.rating}</span>
          </div>
        </div>

        <div className="product-card__brand">{p.brand || ""}</div>
      </div>
    </Link>
  )
}
