import { CiSearch } from 'react-icons/ci'
import logo from '../assets/logo.png'
import Button from './Button'
import { FaPlus } from 'react-icons/fa6'
import { useNavigate } from 'react-router-dom'
import { IoPersonOutline } from 'react-icons/io5'
import { useState } from 'react'
import MyInfo from './MyInfo'
import { useDispatch } from 'react-redux'
import { setSearchQuery } from '../features/searchSlice'
import SearchResult from './SearchResult'

function AppBar() {
  const [showInfo, setShowInfo] = useState(false)
 const [showResult, setShowResult] = useState(false)
    const navigate = useNavigate()
    const dispatch = useDispatch()

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      dispatch(setSearchQuery(e.target.value))
    }

  return (
    <div className='flex h-fit justify-between items-center px-10'>
      {showInfo ? <MyInfo setShowInfo={setShowInfo} /> : null}
      {showResult ? <SearchResult setShowResult={setShowResult} /> : null}
        <img onClick={() => navigate('/')} className='cursor-pointer' src={logo} width={50} alt="" />

        <div className='flex items-center border border-white rounded-lg px-4 py-1'>
            <CiSearch className='text-white text-xl' />
            <input type="search" className='pl-4 text-white focus:outline-none' placeholder='Search Task...' 
            onChange={handleChange}
            onClick={() => setShowResult(true)}
            />
        </div>

        <div className='flex font-bold text-white gap-10'>
            <button className='cursor-pointer'
            onClick={() => navigate('/today')}
            >Today</button>
            <button className='cursor-pointer'
            onClick={() => navigate('/week')}
            >Week</button>
            <button className='cursor-pointer'
            onClick={() => navigate('/month')}
            >Month</button>
            <div onClick={() => navigate('/tasks')}>
              <Button color='#8334eb' text='Tasks' />
            </div>
            <div onClick={() => navigate('/new')}>
              <Button color={'#8334eb'} text='New Task' icon={<FaPlus />} />
            </div>
            <div className='w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center text-2xl cursor-pointer'
            onClick={() => setShowInfo(prev => !prev)}
            >
                <IoPersonOutline />
            </div>
        </div>
    </div>
  )
}

export default AppBar