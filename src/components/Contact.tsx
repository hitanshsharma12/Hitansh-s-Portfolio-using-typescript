export default function Contact() {
    return (
        <section className="py-20 bg-gray-50  dark:bg-gray-900">
            <div className="max-w-2xl mx-auto px-6">
<h2 className="text-2xl font-bold mb-6 text-center">Get In Touch</h2>
  <div className="flex flex-col gap-4">
<input className="border p-3 rounded" placeholder="Name"/>
<input className="border p-3 rounded" placeholder="Email"/>

<textarea className="border p-3 rounded" placeholder="Massage"></textarea>
<button className="bg-indigo-500 text-white py-3 rounded-lg">Send Message</button>
</div></div>
        </section>
    )
}