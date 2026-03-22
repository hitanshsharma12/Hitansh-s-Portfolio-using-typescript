import DarkModeToggle from "./DarkModeToggle";


export default function Navbar() {
return(
 <nav className= "w-full bg-white shadow-sm  dark:bg-gray-900">
   <div className="max-w-6xl mx-auto flex justify-between items-center py-4 px-6">
   <h1 className="text-xl font-bold">Hitansh</h1> 
   <div><DarkModeToggle/></div>
<ul className="flex gap-8 text-gray-600 font-medium">
    <li className="cursor-pointer hover:text-indigo-500">Home</li>
    <li className="cursor-pointer hover:text-indigo-500">Skills</li>
    <li className="cursor-pointer hover:text-indigo-500">Experience</li>
    <li className="cursor-pointer hover:text-indigo-500">Projects</li>
    <li className="cursor-pointer hover:text-indigo-500">Blogs</li>
    <li className="cursor-pointer hover:text-indigo-500">Contect</li>
   </ul>
</div>
  </nav>
)
}