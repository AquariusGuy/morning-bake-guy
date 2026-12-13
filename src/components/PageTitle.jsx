import React from 'react'

const PageTitle = ({ title }) => {
    return (
        <div className="mb-8 border-b-5 border-gray-200 pb-4">

            <h2 className="text-3xl font-bold text-amber-800">
                {title}
            </h2>
        </div>
    )
}

export default PageTitle