import React from 'react'
import MainLayout from '../layouts/MainLayout'
import PageTitle from '../components/PageTitle'

const About = () => {
    return (
        <MainLayout>
            <PageTitle title="About Us" />

            <div className='flex flex-wrap items-center'>
                <img src="/images/home.jpeg" className="w-full max-w-2xl rounded-lg object-cover" />

                <div className='ml-10'>
                    <h2 className='text-xl font-bold text-amber-600 pb-2'>Morning Bake</h2>
                    <p>Location: Nakhon Pathom, Thailand</p>
                    <p>Opening Hours: 08.30 - 18.30</p>
                    <p>Tel: 081 593 3614</p>
                </div>
                
            </div>


        </MainLayout>
    )
}

export default About