import { useEffect, useState } from "react";
import api from "../services/api";

export default function JobsTable() {

    const [jobs, setJobs] = useState([]);

    useEffect(() => {

        api.get("/jobs", {
            headers: {
                Authorization:
                    "Bearer " + localStorage.getItem("token")
            }
        })
        .then(res => setJobs(res.data));

    }, []);

    return (

        <div className="bg-slate-900 rounded-3xl p-6 shadow-lg">

            <h3 className="text-2xl font-semibold mb-5 text-white">
                📄 Recent Jobs
            </h3>

            <table className="w-full text-white">

                <thead>

                    <tr className="text-gray-400 border-b border-slate-700">

                        <th className="py-3 text-left">Title</th>
                        <th className="text-left">Status</th>
                        <th className="text-left">Priority</th>

                    </tr>

                </thead>

                <tbody>

                    {jobs.slice(0,5).map(job=>(

                        <tr
                            key={job.id}
                            className="border-b border-slate-800"
                        >

                            <td className="py-3">
                                {job.title}
                            </td>

                            <td>

                                <span className="bg-green-600 px-3 py-1 rounded-full">

                                    {job.status}

                                </span>

                            </td>

                            <td>

                                {job.priority}

                            </td>

                        </tr>

                    ))}

                </tbody>

            </table>

        </div>

    );

}