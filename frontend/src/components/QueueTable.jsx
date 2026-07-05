import { useEffect,useState } from "react";
import api from "../services/api";

export default function QueueTable(){

    const [queues,setQueues]=useState([]);

    useEffect(()=>{

        api.get("/queues",{

            headers:{
                Authorization:
                "Bearer "+localStorage.getItem("token")
            }

        })

        .then(res=>setQueues(res.data));

    },[]);

    return(

        <div className="bg-slate-900 rounded-3xl p-6 shadow-lg">

            <h3 className="text-2xl text-white mb-5">

                📦 Queue Health

            </h3>

            {

                queues.map(queue=>(

                    <div
                        key={queue.id}
                        className="flex justify-between py-4 border-b border-slate-700 text-white"
                    >

                        <div>

                            {queue.name}

                        </div>

                        <div className="text-green-400">

                            Healthy

                        </div>

                    </div>

                ))

            }

        </div>

    );

}