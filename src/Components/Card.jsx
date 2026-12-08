import { User2Icon } from "lucide-react"
import users from "../Data/user"


function Card(){
    
        let count = 0;
        for (const element of users) {
            count++;
        }
        let active = 0;
        let inactive = 0;
        for (let i = 0; i < users.length ; i++) {
            if(users[i].Status == "Active"){
                active++;
            }
            else if(users[i].Status == "Inactive"){
                inactive++;
            }
        }



        let male = 0;
        let female = 0;
        for(let i = 0; i < users.length ; i++){
            if(users[i].Gender === "Male"){
                male++;
            }
            else if(users[i].Gender === "Female")   {
                female++;
            }
        }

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
              
            
                <h1 className="font-bold text-xl">{count}</h1>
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
                <h1 className="font-bold text-xl">{active}</h1>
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
                <h1 className="font-bold text-xl">{inactive}</h1>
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
                <h1 className="font-bold text-xl">{male} / {female}</h1>
                <p className="text-sm">Male / Female</p>
            </div>
            </div>
        </div>

        </div>
    )
}

export default Card