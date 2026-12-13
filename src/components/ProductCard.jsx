import React from 'react'

const ProductCard = ({ name, description, price, image }) => {
    return (
        <div className="flex flex-col justify-between overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
            <div>
                <img src={image} className="h-65 w-full object-cover" />

                <div className="p-4">
                    <h2 className="font-bold text-gray-800">{name}</h2>
                    <p className="mt-1 text-xs text-gray-500">{description}</p>

                    <p className="font-bold text-blue-600">
                        {price} บาท
                    </p>

                </div>
            </div>

        </div>
    )
}

export default ProductCard