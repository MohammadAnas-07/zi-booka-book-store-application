import React, { useState, useContext } from 'react'
import { ShopContext } from '../pages/context/ShopContext'
import { dummyAddress } from '../assets/data'

const CartTotal = () => {
  const {navigate, books, currency, cartItems, setCartItems, method, setMethod, getTotalCount, getTotalItem, delivery_charges, user} = useContext(ShopContext)

    const [address, setAddress] = useState(dummyAddress)
    const [showAddress, setShowAddress] = useState(false)
    const [selectedAddress, setSelectedAddress] = useState(dummyAddress[0])

  return (
    <div>
      <h3 className='bold-22'>
        Order Details
        <span className='bold-14 text-secondary'>({getTotalItem()}) Items</span> 
      </h3>
      <hr className='border-gray-300 my-5'/>
      {/* Payment & Addresses */}
      <div className='mb-5'>
        <div className='my-5'>
          <h4 className='h4 mb-5'>Where to ship your order?</h4>
          <div className='relative flex justify-between items-start mt-2'>
            <p>{selectedAddress ? `${selectedAddress.street}, 
            ${selectedAddress.city}, ${selectedAddress.state}, ${selectedAddress.country}`: "No address found"}</p>
            <button onClick={() =>setShowAddress(!showAddress)} className='text-secondary medium-14 hover:underline cursor-pointer'>Change</button>
            {showAddress && (
              <div className='absolute top-10 py-1 bg-white ring-1 ring-slate-900/10 text-sm w-full'>
                {address.map((address, index) =>(
                  <p key={index} onClick={()=>{
                    setSelectedAddress(address);
                    setShowAddress(false);}}
                    className='p-2 cursor-pointer hover:bg-gray-100 medium-14'>{address.street}, {address.city}, 
                    {address.state}, {""}, {address.country}
                  </p>
                ))}
                <p onClick={()=>navigate("/address-form")} className='p-2 text-center cursor-pointer hover:bg-tertiary'>Add Address</p>
              </div>
            )}
          </div>
        </div>
        <hr className='border-gray-300 my-5'/>
        <div className='my-6'>
          <h4 className='h4 mb-5'>Payment Method?</h4>
          <div className='flex gap-3'>
            <div onClick={() =>setMethod("COD")} className={`${
            method === "COD" ? "btn-secondary" : "btn-white"} !py-1 text-xs cursor-pointer`}>
            Cash on Delivery
            </div>
            <div onClick={()=>setMethod("stripe")} className={`${
            method === "stripe" ? "btn-secondary" : "btn-white"} !py-1 text-xs cursor-pointer`}>
              Stripe
            </div>
          </div>
        </div>
        <hr className='border-gray-300 my-5'/>
      </div>
      <div className='mt-4 space-y-2'>
        <div className='flex justify-between'>
          <h5 className='h5'>Price</h5>
          <p className='font-bold'>{currency}{getTotalCount()}</p>
        </div>
        <div className='flex justify-between'>
          <h5 className='h5'>Shipping Fee</h5>
          <p className='font-bold'>{currency}{getTotalCount() === 0 ? "$0.00": `${delivery_charges}.00`}</p>
        </div>
        <div className='flex justify-between'>
          <h5 className='h5'>TAX(2%)</h5>
          <p className='font-bold'>{currency}{(getTotalCount() * 0.02).toFixed(2)}</p>
        </div>
        <div className='flex justify-between text-lg font-medium mt-3'>
          <h4 className='h4'>Total Amount:</h4>
          <p className='bold-18'>{currency}{getTotalCount() === 0 ? "$0.00": getTotalCount() + delivery_charges + (getTotalCount() * 0.02).toFixed(2) }</p>
        </div>
      </div>
      <button type="submit" className='btn-dark w-full mt-8 !rounded-md'>
        Proceed to Payment
      </button>
    </div>
  )
}

export default CartTotal