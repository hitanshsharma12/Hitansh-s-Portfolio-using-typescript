
import { FaGithub, FaLinkedin, FaTwitter } from 'react-icons/fa';

export default function Hero() {
return (
    <section className="bg-gray-50 py-20  dark:bg-gray-900">
<div className="max-w-6xl mx-auto flex items-center justify-between px-6">
   <div> 
  

    <h1 className="text-4xl font-bold mb-4"
    >Hi, I'm <span className="text-indigo-500">Hitansh Sharma</span></h1>
    <p className="text-gray-600 mb-6"> A self taught programmer | Fitness Enthusiast | Loves everything in Tech.. </p>
    <div className="space-x-1">
    <button className="bg-indigo-500 text-white px-6 py-2 rounded-lg hover:scale-103 cursor-pointer">Download Resume</button>
  
   <div className='justify-start flex py-3 '>
   <a href="https://www.linkedin.com/in/hitansh-sharma-357911307" > <button className='text-2xl px-5  cursor-pointer hover:scale-110' ><FaLinkedin/></button></a>
  <a href="https://x.com/HitanshSharma13/status/2029165533028057352?s=20">  <button className='text-2xl px-5cursor-pointer cursor-pointer hover:scale-110'><FaTwitter/></button> </a>
   <a href="https://github.com/hitanshsharma12"> <button className='text-2xl px-5 cursor-pointer hover:scale-110'><FaGithub/></button> </a>
    </div> 
    </div>
    </div>
   
</div>



    </section>
)
}