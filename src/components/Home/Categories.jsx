import React from 'react'
import CategoriesHeader from './CategoriesHeader'
import CategoriesBar from './CategoriesBar'
const Categories = () => {
  return (
    <div className='w-full my-4 '>
        <CategoriesHeader/>
        <h1 className='text-2xl font-semibold my-6'>Browse By Category</h1>
        <CategoriesBar/>
    </div>
  )
}

export default Categories
