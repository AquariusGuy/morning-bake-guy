import React from 'react'
import MainLayout from '../layouts/MainLayout'
import PageTitle from '../components/PageTitle'

const NotFound = () => {
    return (
        <MainLayout>
            <PageTitle title="Not Found" />
            <h1 className="text-center text-6xl font-bold text-red-700 m-3">404</h1>

            <p className="text-center text-3xl font-bold text-amber-800">Page Not Found</p>

            <div className='text-center mt-50'>
                <a href="/">
                    <button className="w-35 cursor-pointer rounded-lg bg-amber-900 py-2 text-sm font-medium text-white hover:bg-amber-700 ">
                        Home
                    </button>
                </a>
            </div>
        </MainLayout>
    )
}

export default NotFound