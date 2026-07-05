export default function StatCard({
  title,
  value,
  icon,
  color
}) {

  return (

    <div
      className="rounded-3xl p-6 shadow-xl text-white"
      style={{ background: color }}
    >

      <div className="text-4xl mb-4">

        {icon}

      </div>

      <h4 className="text-lg">

        {title}

      </h4>

      <h1 className="text-5xl font-bold mt-3">

        {value}

      </h1>

    </div>

  );

}