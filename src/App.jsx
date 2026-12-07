import Navbar from './Components/Navbar'
import Card from './Components/Card'
import UserTable from './Components/UserTable'

function App(){
  return (
    <div className='min-h-screen m-auto'>
        <Navbar />
        <div className='text-black px-4 py-3 '>
          <h1 className='font-bold text-2xl'>Dashboard Overview</h1>
          <p className='text-sm'>Manage and  enroll all Registered Users</p>
        </div>
        <Card />
        <div className='flex justify-between m-4 shadow-2xl'>
            <div className='p-3'>
              <h1 className='font-bold text-xl'>All Users</h1>
              <p className='text-sm '>Registered users</p>
            </div>
            <div>
              <button className='bg-black text-white font-bold text-xl m-2 p-4 rounded-xl border-2 hover:bg-pink-300'>+ Add User</button>
            </div>
        </div>
        <div className='p-6'>
          <h1 className='font-bold text-xl '>USER RECORDS TABLE</h1>
          <p className='text-sm '>The table shows all Registered users</p>
        </div>
        <UserTable />
    </div>
  )
}

export default App