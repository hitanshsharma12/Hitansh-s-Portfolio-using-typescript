import { SiTypescript } from "react-icons/si";
import { FaNodeJs } from "react-icons/fa";
import { RiTailwindCssFill } from "react-icons/ri";
import { RiNextjsFill } from "react-icons/ri";
import { SiMongodb } from "react-icons/si";
import { FaRust } from "react-icons/fa";
import { SiRedux } from "react-icons/si";
import { FiFramer } from "react-icons/fi";
import { SiExpress } from "react-icons/si";
import { SiMongoose } from "react-icons/si";
import { BiLogoPostgresql } from "react-icons/bi";
import { SiPrisma } from "react-icons/si";
import { SiSocketdotio } from "react-icons/si";
import { FaDocker } from "react-icons/fa";

export default function Resume() {
  // Frontend 
  const frontendTechs = [
    { Icon: SiTypescript, name: 'TypeScript', color: 'text-blue-500 hover:text-blue-600' },
    { Icon: RiTailwindCssFill, name: 'Tailwind CSS', color: 'text-cyan-500 hover:text-cyan-600' },
    { Icon: SiRedux, name: 'Redux', color: 'text-purple-500 hover:text-purple-600' },
    { Icon: RiNextjsFill, name: 'Next.js', color: 'text-gray-900 dark:text-white hover:text-gray-700' },
    { Icon: FiFramer, name: 'Framer Motion', color: 'text-pink-500 hover:text-pink-600' },
  ];

  //Backend 
  const backendTechs = [
    { Icon: FaNodeJs, name: 'Node.js', color: 'text-green-500 hover:text-green-600' },
    { Icon: SiExpress, name: 'Express.js', color: 'text-gray-700 dark:text-gray-300 hover:text-gray-900' },
    { Icon: SiMongodb, name: 'MongoDB', color: 'text-green-600 hover:text-green-700' },
    { Icon: SiMongoose, name: 'Mongoose', color: 'text-red-600 hover:text-red-700' },
    { Icon: BiLogoPostgresql, name: 'PostgreSQL', color: 'text-blue-600 hover:text-blue-700' },
    { Icon: SiPrisma, name: 'Prisma', color: 'text-gray-800 dark:text-white hover:text-gray-900' },
    { Icon: SiSocketdotio, name: 'Socket.io', color: 'text-gray-900 dark:text-white hover:text-gray-700' },
    { Icon: FaRust, name: 'Rust', color: 'text-orange-600 hover:text-orange-700' },
  ];

  // DevOps tools
  const devOpsTechs = [
    { Icon: FaDocker, name: 'Docker', color: 'text-blue-500 hover:text-blue-600' },
  ];

  return (
    <section className="py-16 bg-gray-50 dark:bg-gray-900 transition-colors">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-4xl font-bold mb-10 text-gray-900 dark:text-white">
          Skills & Tools
        </h2>

        <div className="grid md:grid-cols-2 gap-6">
          
          {/* Education Card */}
          <div className="bg-white dark:bg-gray-800 shadow-lg p-6 rounded-xl transition-colors border border-gray-200 dark:border-gray-700">
            <h3 className="font-semibold mb-3 text-xl text-gray-900 dark:text-white">
              Education & Achievements
            </h3>
            <p className="text-gray-600 dark:text-gray-400">
              BCA, Himachal Pradesh University | 100x School
            </p>
          </div>

          {/* Skills Card */}
          <div className="bg-white dark:bg-gray-800 shadow-lg p-6 rounded-xl transition-colors border border-gray-200 dark:border-gray-700">
            
            {/* Frontend */}
            <h3 className="font-semibold mb-4 text-xl text-gray-900 dark:text-white">
              Frontend
            </h3>
            <div className="flex flex-wrap gap-4 mb-6">
              {frontendTechs.map(({ Icon, name, color }) => (
                <div key={name} className="relative group">
                  {(Icon as any)({ 
                    className: `text-5xl ${color} cursor-pointer hover:scale-125 transition-transform duration-300`,
                    size: 40
                  })}
                  <span className="absolute -bottom-10 left-1/2 -translate-x-1/2 px-3 py-1.5 bg-gray-900 dark:bg-gray-700 text-white text-xs rounded-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible group-hover:-translate-y-1 transition-all duration-300 whitespace-nowrap pointer-events-none shadow-lg">
                    {name}
                    <span className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-gray-900 dark:bg-gray-700 rotate-45"></span>
                  </span>
                </div>
              ))}
            </div>

            {/* Backend */}
            <h3 className="font-semibold mb-4 text-xl text-gray-900 dark:text-white">
              Backend
            </h3>
            <div className="flex flex-wrap gap-4 mb-6">
              {backendTechs.map(({ Icon, name, color }) => (
                <div key={name} className="relative group">
                  {(Icon as any)({ 
                    className: `text-5xl ${color} cursor-pointer hover:scale-125 transition-transform duration-300`,
                    size: 40
                  })}
                  <span className="absolute -bottom-10 left-1/2 -translate-x-1/2 px-3 py-1.5 bg-gray-900 dark:bg-gray-700 text-white text-xs rounded-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible group-hover:-translate-y-1 transition-all duration-300 whitespace-nowrap pointer-events-none shadow-lg">
                    {name}
                    <span className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-gray-900 dark:bg-gray-700 rotate-45"></span>
                  </span>
                </div>
              ))}
            </div>

            {/* DevOps */}
            <h3 className="font-semibold mb-4 text-xl text-gray-900 dark:text-white">
              DevOps Tools
            </h3>
            <div className="flex flex-wrap gap-4">
              {devOpsTechs.map(({ Icon, name, color }) => (
                <div key={name} className="relative group">
                  {(Icon as any)({ 
                    className: `text-5xl ${color} cursor-pointer hover:scale-125 transition-transform duration-300`,
                    size: 40
                  })}
                  <span className="absolute -bottom-10 left-1/2 -translate-x-1/2 px-3 py-1.5 bg-gray-900 dark:bg-gray-700 text-white text-xs rounded-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible group-hover:-translate-y-1 transition-all duration-300 whitespace-nowrap pointer-events-none shadow-lg">
                    {name}
                    <span className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-gray-900 dark:bg-gray-700 rotate-45"></span>
                  </span>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}