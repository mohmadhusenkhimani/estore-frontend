
import React from 'react'

const Card = ({name,img,description,price,handleAddToCart, handleProductDetail}) => {
    return (

        <div className="card h-100 border-0 shadow-sm" onClick={handleProductDetail} style={{ cursor: "pointer" }}>

            <img src={img} className="card-img-top p-3" alt={name} style={{ height: "230px", objectFit: "contain" }} />

            <div className="card-body d-flex flex-column">

                <h5 className="card-title fw-bold">{name}</h5>

                <p className="card-text text-muted">{description}</p>

                <h5 className="text-success mt-auto">₹{price}</h5>

                <button className='btn btn-success mt-3' onClick={handleAddToCart}>
                    Add to Cart
                </button>

            </div>

        </div>
    )
}

export default Card
