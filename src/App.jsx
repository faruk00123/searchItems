import React, { useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router'

const App = () => {
  const [items, setItems] = useState([])

  const [search, setSearch] = useSearchParams();
  const searchQuery = search.get('q') || '';
  const [searchTerms, setSearchTerms] = useState(searchQuery)



  const filterBlogs = items.filter(blo => blo.name.toLowerCase().includes(searchQuery.toLowerCase()))

  console.log(searchTerms)

  const searchTiems = (e)=>{
      e.preventDefault()
      setSearch({q: searchTerms})
  }



  useEffect(()=>{
    fetch('https://jsonplaceholder.typicode.com/comments')
    .then(res => res.json())
    .then(data => {
      setItems(data.slice(0, 50))
    })
  },[])
  return (
    <section className='container mx-auto'>
      <div>
        <h1 className='text-center my-5 text-3xl font-bold'>Search your items</h1>
        <form onSubmit={searchTiems} className='flex justify-center items-center'>
          <input
          value={searchTerms}
          onChange={(e) => setSearchTerms(e.target.value)}
          className='w-50 md:w-96 xl:w-[600px] border rounded border-cyan-500 py-2 px-1 focus:outline-none placeholder:text-pink-400' type='text' name='search' id='search' placeholder='search items...'/>
          <button className='bg-green-500 py-2 px-6 cursor-pointer rounded-br rounded-tr border-cyan-500' type='submit'>Search</button>
        </form>
        <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4'>
          {
            filterBlogs.length > 0 ? filterBlogs.map((item) => (
              <div className='bg-gray-50 py-2 px-1 my-5 mx-3 shadow-lg' key={item.id}>
                <p className='truncate text-xl font-semibold mb-2'>{item.name}</p>
                <p className='truncate text-lg mb-2'>{item.email}</p>
                <p className='truncate text-md text-gray-500 mb-2'>{item.body}</p>
                <Link to={`/show/${item.id}`} className='py-2 -mb-1 mt-2 cursor-pointer hover:bg-blue-600 transition-all delay-150 flex justify-center bg-blue-500 w-full text-xl'>More</Link>
              </div>
            )) : <p className='text-center mt-8 text-gray-500'>No Items found!</p>
          }
        </div>
      </div>
    </section>
  )
}

export default App