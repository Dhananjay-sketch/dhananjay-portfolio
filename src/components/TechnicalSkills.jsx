import React from 'react'
import { motion } from 'framer-motion'

const skills = [
  { name: 'Java', level: 90, color: 'from-gray-500 to-black' },
  { name: 'C++', level: 85, color: 'from-gray-500 to-black' },
  { name: 'Python', level: 80, color: 'from-gray-500 to-black' },
  { name: 'HTML/CSS', level: 95, color: 'from-gray-500 to-black' },
  { name: 'JavaScript', level: 88, color: 'from-gray-500 to-black' },
]

export default function TechnicalSkills() {
  return (
    <section className="max-w-4xl mx-auto mt-10 p-6 bg-white backdrop-blur-lg rounded-2xl shadow-[0_4px_30px_rgba(0,0,0,0.4)] border border-white/20">
      <h3 className="text-2xl font-bold text-black mb-8">Technical Skills</h3>

      <div className="space-y-6">
        {skills.map((skill) => (
          <div key={skill.name}>
            <div className="flex justify-between mb-2 text-sm font-medium text-black">
              <span>{skill.name}</span>
              <span>{skill.level}%</span>
            </div>

            <div className="w-full bg-gray-700/50 rounded-full h-2.5 overflow-hidden">
              <div
                className={`bg-gradient-to-r ${skill.color} h-2.5 rounded-full transition-all duration-200`}
                style={{ width: `${skill.level}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
