import './App.css'
import Navbar from './components/navbar'
import Input from './components/input'
import Filter from './components/filter'
import Card from './components/card'
import { useEffect } from 'react'

function App() {
  useEffect(() => {
    const fetchCountries = async () => {

    }
    fetchCountries();
  }, [])


  return (
    <>
      <Navbar />
      <div className='mx-5'>
        <Input />
        <Filter />
        <div className='flex flex-col mx-8 mt-8 mb-16 gap-12'>
          <Card flag={''} name={'United States of America'} population={'5464521654'} region={'Americas'} capital={'Washington, D.C'}></Card>
        </div>
      </div>
    </>
  )
}

export default App
