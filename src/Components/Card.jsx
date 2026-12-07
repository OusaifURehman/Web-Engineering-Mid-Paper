import { User2Icon } from "lucide-react"

function Card(){
    return(
        <div>
        <div className="grid grid-cols md:grid-cols-2">
            <div className="shadow-2xl rounded-lg m-6 px-2">
            <div className="flex justify-between ">
                <div>
                    < User2Icon size={20}/>
                </div>
                <div className="font-bold">
                    <h2>Users</h2>
                </div>
            </div>
            <div className="">
                <h1 className="font-bold text-xl">120</h1>
                <p className="text-sm">Total Users</p>
            </div>
            </div>
            <div className="shadow-2xl rounded-lg m-6 px-2">
            <div className="flex justify-between ">
                <div>
                    < User2Icon size={20}/>
                </div>
                <div className="font-bold">
                    <h2>Active</h2>
                </div>
            </div>
            <div className="">
                <h1 className="font-bold text-xl">85</h1>
                <p className="text-sm">Active Users</p>
            </div>
            </div>
        </div>
                <div className="grid grid-cols md:grid-cols-2">
            <div className="shadow-2xl rounded-lg m-6 px-2">
            <div className="flex justify-between ">
                <div>
                    < User2Icon size={20}/>
                </div>
                <div className="font-bold">
                    <h2>In Actice</h2>
                </div>
            </div>
            <div className="">
                <h1 className="font-bold text-xl">35</h1>
                <p className="text-sm">InActive Users</p>
            </div>
            </div>
            <div className="shadow-2xl rounded-lg m-6 px-2">
            <div className="flex justify-between ">
                <div>
                    < User2Icon size={20}/>
                </div>
                <div className="font-bold">
                    <h2>Gender</h2>
                </div>
            </div>
            <div className="">
                <h1 className="font-bold text-xl">65 / 55</h1>
                <p className="text-sm">Male / Female</p>
            </div>
            </div>
        </div>

        </div>
    )
}

export default Card