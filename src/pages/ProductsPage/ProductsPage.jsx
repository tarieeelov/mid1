import React, { useEffect, useState } from 'react'
import ProductList from '../../components/ProductList/ProductList'
import './ProductsPage.css'

export default function ProductsPage(){
  let [q,setQ] = useState("")
  let [items,setItems] = useState([])
  let [loading,setLoading] = useState(false)
  let [err,setErr] = useState("")

  useEffect(()=>{
    let ok = true
    setLoading(true)
    setErr("")

    let url = "https://dummyjson.com/products?limit=100"
    if(q && q.trim().length>0){
      url = "https://dummyjson.com/products/search?q="+encodeURIComponent(q.trim())
    }

    fetch(url)
      .then(r=>{
        if(!r.ok) throw new Error("bad")
        return r.json()
      })
      .then(d=>{
        if(!ok) return
        let arr = d && d.products ? d.products : []
        setItems(arr)
      })
      .catch(()=>{
        if(!ok) return
        setErr("Ошибка загрузки")
        setItems([])
      })
      .finally(()=>{
        if(!ok) return
        setLoading(false)
      })

    return ()=>{ ok=false }
  },[q])

  return (
    <div className="products-page">
      <div className="container">
        <h1 className="products-page__title">Каталог товаров</h1>

        <div className="products-page__search">
          <input
            value={q}
            onChange={(e)=>setQ(e.target.value)}
            className="products-page__input"
            placeholder="Поиск товаров..."
          />
          <div className="products-page__icon">🔎</div>
        </div>

        {loading && <div className="products-page__box">Загрузка...</div>}
        {!loading && err && <div className="products-page__box products-page__box--err">{err}</div>}

        {!loading && !err && items && items.length===0 && (
          <div className="products-page__box">Товары не найдены</div>
        )}

        {!loading && !err && items && items.length>0 && (
          <ProductList items={items} />
        )}
      </div>
    </div>
  )
}
