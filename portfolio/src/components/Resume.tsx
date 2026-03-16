export default function resume() {
return (
    <section className="py-20">
<div className="max-w-6xl mx-auto px-6">
        <h2 className="text-2xl font-bold mb-10">My Resume</h2>

        <div className="grid md:grid-cols-2 gap-6">

<div className="bg-white shadow p-6 rounded-xl">
    <h3 className="font-semibold mb-2">Education</h3>
    <p>BCA, Himachal Pradesh University | 100x School</p>
</div>

<div className="bg-white shadow p-6 rounded-xl">
    <h3 className="font-semibold mb-2">Skills</h3>
    <p> MERN | DevOps Typescript Tailwind4 Rust </p>

<button className="mt-4 bg-indigo-500 text-white px-4 py-2 rounded-lg cursor-pointer">Download Resume</button>

</div>
</div>
        </div>
    </section>
)
}