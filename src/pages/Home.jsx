import React from 'react'
import Hero from '../components/Hero'
import Categories from '../components/Categories'
import NewArrivals from '../components/NewArrivals'
import PopularBooks from '../components/PopularBooks'
import FeaturedBooks from '../components/FeaturedBooks'
import Achievement from '../components/Achievement'
import NewsLetter from '../components/NewsLetter'

const Home = () => {
  return (
    <>
      <Hero />
      <Categories />
      <NewArrivals />
      <FeaturedBooks />
      <PopularBooks />
      <Achievement />
      <NewsLetter />
    </>
  )
}

export default Home