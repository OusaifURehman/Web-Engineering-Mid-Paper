import users from '../Data/user'
import { Trash2Icon, Eye, Pencil } from 'lucide-react'

function UserTable() {
    return (
        <div className='p-4 overflow-x-auto'>
            <table className='w-full text-left border-collapse'>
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
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {users.map((u) => (
                        <tr key={u.ID} className='border-t'>
                            <td>{u.ID}</td>
                            <td>{u.Name}</td>
                            <td>{u.Email}</td>
                            <td>{u.Phone}</td>
                            <td>{u.Gender}</td>
                            <td>{u.City}</td>
                            <td>{u.Status}</td>
                            <td>{u.CreatedAt}</td>
                            {/* Table cells must be direct children of each table row. */}
                            <td>
                                <div className='flex gap-3 items-center'>
                                    <Pencil size={18} />
                                    <Eye size={18} />
                                    <Trash2Icon size={18} />
                                </div>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}

export default UserTable
