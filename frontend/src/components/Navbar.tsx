import { Link } from 'react-router-dom'
import logo from '../assets/logo.png'
import { useSelector } from 'react-redux'

function Navbar() {
  const isLoggedin = useSelector((state: any) => state.userInfo.isLoggedin)
  return (
    <div className='flex justify-between items-center px-10 text-white'>
        <div className='cursor-pointer'><img width={50} src={logo} alt="" /></div>
        <div className='font-bold flex gap-10'>
          <button className='cursor-pointer'>Product</button>
          <button className='cursor-pointer'>Features</button>
          <button className='cursor-pointer'>Marketplace</button>
          <button className='cursor-pointer'>About</button>
        </div>
        {isLoggedin ? <div className='flex gap-5'>
          <button className='cursor-pointer border border-white p-1 rounded-lg px-3'> <Link to={'/tasks'}>Tasks</Link> </button>
        </div> : 
        <div className='flex gap-5'>
          <button className='cursor-pointer'> <Link to={"/signin"}>Sign in</Link> </button>
          <button className='cursor-pointer border border-white p-1 rounded-lg px-3'> <Link to={'/signup'}>Sign up</Link> </button>
        </div> 
        }
    </div>
  )
}

export default Navbar