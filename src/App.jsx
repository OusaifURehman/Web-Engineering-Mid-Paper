import Navbar from './Components/Navbar'
import CardTable from './Components/CardTable'
import UserTable from './Components/UserTable'
import cards from './Data/card'

function App() {
  return (
    <div className='min-h-screen m-auto'>
      <Navbar />

      <div className='text-black px-4 py-3'>
        <h1 className='font-bold text-2xl'>Dashboard Overview</h1>
        <p className='text-sm'>Manage and enroll all Registered Users</p>
      </div>

      {/* Pass the card data array to CardTable using props. */}
      <CardTable cards={cards} />

      <div className='flex justify-between m-4 shadow-lg rounded-lg'>
        <div className='p-3'>
          <h1 className='font-bold text-xl'>All Users</h1>
          <p className='text-sm'>Registered users</p>
        </div>
        {/* Add User was only a visual button, so it is removed until it has functionality. */}
      </div>

      <div className='p-6'>
        <h1 className='font-bold text-xl'>USER RECORDS TABLE</h1>
        <p className='text-sm'>The table shows all Registered users</p>
      </div>

      <UserTable />
    </div>
  )
}

export default App
