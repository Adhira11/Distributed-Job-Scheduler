import {
LineChart,
Line,
CartesianGrid,
XAxis,
YAxis,
Tooltip
}
from "recharts";

const data=[

{day:"Mon",jobs:1},
{day:"Tue",jobs:3},
{day:"Wed",jobs:2},
{day:"Thu",jobs:4},
{day:"Fri",jobs:6},
{day:"Sat",jobs:4},
{day:"Sun",jobs:5}

];

export default function SystemChart(){

return(

<div className="bg-slate-900 rounded-3xl p-6 shadow-lg">

<h3 className="text-white text-2xl mb-5">

📈 System Activity

</h3>

<LineChart
width={420}
height={250}
data={data}
>

<CartesianGrid stroke="#444"/>

<XAxis dataKey="day"/>

<YAxis/>

<Tooltip/>

<Line
type="monotone"
dataKey="jobs"
stroke="#7c3aed"
strokeWidth={3}
/>

</LineChart>

</div>

);

}