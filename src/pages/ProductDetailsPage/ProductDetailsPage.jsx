import React, { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import './ProductDetailsPage.css'

export default function ProductDetailsPage(){
  let { id } = useParams()
  let [p,setP] = useState(null)
  let [loading,setLoading] = useState(false)
  let [err,setErr] = useState("")

  useEffect(()=>{
    let ok = true
    setLoading(true)
    setErr("")
    setP(null)

    fetch("https://dummyjson.com/products/"+id)
      .then(r=>{
        if(!r.ok) throw new Error("bad")
        return r.json()
      })
      .then(d=>{
        if(!ok) return
        setP(d)
      })
      .catch(()=>{
        if(!ok) return
        setErr("Ошибка загрузки товара")
      })
      .finally(()=>{
        if(!ok) return
        setLoading(false)
      })

    return ()=>{ ok=false }
  },[id])

  return (
    <div className="details-page">
      <div className="container">
        <Link to="/" className="details-page__back">← Назад к каталогу</Link>

        {loading && <div className="details-page__box">Загрузка...</div>}
        {!loading && err && <div className="details-page__box details-page__box--err">{err}</div>}

        {!loading && !err && p && (
          <div className="details">
            <div className="details__left">
              <div className="details__imgwrap">
                <img className="details__img" src={p.thumbnail} alt={p.title} />
              </div>
            </div>

            <div className="details__right">
              <h2 className="details__title">{p.title}</h2>
              <div className="details__desc">{p.description}</div>

              <div className="details__priceRow">
                <div className="details__price">${p.price}</div>
                <div className="details__badge">-{p.discountPercentage}%</div>
              </div>

              <div className="details__grid">
                <div className="details__row"><div className="details__k">Рейтинг:</div><div className="details__v">{p.rating}</div></div>
                <div className="details__row"><div className="details__k">В наличии:</div><div className="details__v">{p.stock}</div></div>
                <div className="details__row"><div className="details__k">Бренд:</div><div className="details__v">{p.brand || "—"}</div></div>
                <div className="details__row"><div className="details__k">Категория:</div><div className="details__v">{p.category || "—"}</div></div>
                <div className="details__row"><div className="details__k">Вес:</div><div className="details__v">{p.weight != null ? p.weight : "—"}</div></div>
                <div className="details__row"><div className="details__k">Доступность:</div><div className="details__v details__v--ok">{p.availabilityStatus || (p.stock>0 ? "In Stock" : "Out of Stock")}</div></div>

                <div className="details__row"><div className="details__k">Скидка %:</div><div className="details__v">{p.discountPercentage}</div></div>
                <div className="details__row"><div className="details__k">SKU:</div><div className="details__v">{p.sku || "—"}</div></div>
                <div className="details__row"><div className="details__k">Гарантия:</div><div className="details__v">{p.warrantyInformation || "—"}</div></div>
                <div className="details__row"><div className="details__k">Доставка:</div><div className="details__v">{p.shippingInformation || "—"}</div></div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
