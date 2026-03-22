export default function Projects() {
    return(
        <section className="py-20  dark:bg-gray-900">
            <div className="max-w-6xl mx-auto px-6 ">
<h2 className=" text-2xl font-bold mb-10">Projects</h2>
<div className="grid md:grid-cols-3 gap-6">

<div className="bg-white shadow rounded-xl p-4  dark:bg-gray-800">
    <div className="bg-gray-200 h-40 rounded  dark:bg-gray-800">
<h3  className="mt-4 font-semibold">Project One</h3>
<p className="text-gray-500 text-sm">Descprition</p>

 <div className="flex gap-3 mt-19 pl-1.5">
  
              <button className="border px-3 py-1 rounded ">
                GitHub
              </button>

              <button className="bg-indigo-500 text-white px-3 py-1 rounded">
                Live Demo
              </button>

</div>
</div>
</div>

<div className="bg-white shadow rounded-xl p-4  dark:bg-gray-800">
    <div className="bg-gray-200 h-40 rounded  dark:bg-gray-800">
<h3  className="mt-4 font-semibold">Project Two</h3>
<p className="text-gray-500 text-sm">Descprition</p>

 <div className="flex gap-3 mt-19 pl-1.5">
              <button className="border px-3 py-1 rounded ">
                GitHub
              </button>

              <button className="bg-indigo-500 text-white px-3 py-1 rounded">
                Live Demo
              </button>

</div>

</div>
</div>
</div>
</div>
            
        </section>
    )
}