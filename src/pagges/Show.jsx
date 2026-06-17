import React, { useEffect, useState } from 'react'
import {useNavigate, useParams } from 'react-router'

const Show = () => {
    const [items, setItems] = useState([])
    const Location = window.location.pathname;
    const useNavi = useNavigate()

    const {id} = useParams()
      useEffect(()=>{
        fetch(`https://jsonplaceholder.typicode.com/comments/${id}`)
        .then(res => res.json())
        .then(data => setItems(data))
      },[])
  return (
    <div className='flex flex-col items-center m-auto max-w-96 bg-white shadow-xl mt-5'>
        <h1 className='my-2 bg-gray-300 py-1 w-full text-center text-xl'>PathName: <span className='text-green-600 text-lg'>{Location}</span></h1>
        <p className='text-xl font-semibold mb-2'>{items.name}</p>
        <p className='text-lg mb-2'>{items.email}</p>
        <p className='text-md text-gray-500 mb-2'>{items.body}</p>
        <button className='py-2 mt-2 cursor-pointer hover:bg-blue-600 transition-all delay-150 flex justify-center bg-blue-500 w-full text-xl' onClick={() => useNavi('/')}>Go to home</button>
    </div>
  )
}

export default Show