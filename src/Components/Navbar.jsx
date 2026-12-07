import { User2Icon } from "lucide-react"

function Navbar(){
    return(
        <div className="bg-gray-600  text-white p-4 flex justify-between ">
            <div className="flex">
                <div className="rounded-lg bg-amber-600 p-4">
                    <User2Icon size={30} />
                </div>
                <div className="px-4">
                    <h1 className="font-bold text-xl">UserHub</h1>
                    <p className="font-bold text-sm">Management Dashboard</p>
                </div>
            </div>
            <div className="text-green-500 border rounded-xl p-4">
                <a href="#">Admin</a>
            </div>
        </div>
    )
}

export default Navbar