import { useEffect,useState } from "react";
import api from "../services/api";

export default function WorkersTable(){

    const [workers,setWorkers]=useState([]);

    useEffect(()=>{

        api.get("/workers",{

            headers:{
                Authorization:
                "Bearer "+localStorage.getItem("token")
            }

        })

        .then(res => setWorkers(res.data.workers));

    },[]);

    return(

        <div className="bg-slate-900 rounded-3xl p-6 shadow-lg">

            <h3 className="text-2xl text-white mb-5">

                👷 Workers

            </h3>

            {

                workers.map(worker=>(

                    <div
                        key={worker.id}
                        className="flex justify-between py-4 border-b border-slate-700 text-white"
                    >

                        <div>

                            {worker.name}

                        </div>

                        <div className="text-green-400">

                            🟢 {worker.status}

                        </div>

                    </div>

                ))

            }

        </div>

    );

}