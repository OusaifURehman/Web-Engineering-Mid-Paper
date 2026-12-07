import users from '../Data/user'
import { Trash2Icon,Eye,Pencil } from 'lucide-react'

function UserTable(){
    return(
        <div className='p-4'>
            <table className='w-full'>
                <thead>
                    <tr>
                    <th>ID</th>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Phone</th>
                    <th>Gender</th>
                    <th>City</th>
                    <th>Status</th>
                    <th>CreatedAt</th>
                    <th>Active</th>
                    </tr>
                </thead>
                <tbody className=''>
                    {
                        users.map((u) => (
                            <tr key={u.ID}>
                                <td>{u.ID}</td>
                                <td>{u.Name}</td>
                                <td>{u.Email}</td>
                                <td>{u.Phone}</td>
                                <td>{u.Gender}</td>
                                <td>{u.City}</td>
                                <td>{u.Status}</td>
                                <td>{u.CreatedAt}</td>
                                <div className='flex'>
                                    <Pencil/>
                                    <Eye/>
                                    <Trash2Icon/>
                                </div>
                            </tr>
                        ))
                    }
                </tbody>
            </table>-
        </div>
    )
}

export default UserTable