import React from 'react'
import MainLayout from '../layouts/MainLayout'
import PageTitle from '../components/PageTitle'

const Home = () => {
    return (
        <MainLayout>
            <PageTitle title="Welcome to Morning Bake" />

            <img src="/images/home.jpeg" className="mx-auto w-full max-w-2xl rounded-lg object-cover" />

            <p className='my-5 text-center'>Freshly baked bread and pastries, made with love every Morning</p>

            <div className='text-center'>
                <a href="products">
                    <button className="w-35 cursor-pointer rounded-lg bg-amber-900 py-2 text-sm font-medium text-white hover:bg-amber-700 ">
                        View Product
                    </button>
                </a>
            </div>

        </MainLayout>
    )
}

export default Home