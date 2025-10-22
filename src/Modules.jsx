import React, { useState } from 'react'
import { FaCheck, FaCheckCircle, FaChevronUp, FaClock, FaFile, FaPlayCircle } from 'react-icons/fa';
import { FaChevronDown } from 'react-icons/fa6';
import { IoMdCheckmarkCircleOutline } from 'react-icons/io';
import { IoPlayOutline } from 'react-icons/io5';

const Module = () => {
  const [expandedModules, setExpandedModules] = useState([0])
  const [completedLessons, setCompletedLessons] = useState(['1-1', '1-2', '2-1']);
  const [currentLesson, setCurrentLesson] = useState("2-2");

  const courseData = {
    title: "Complete Web Development Bootcamp",
    progress: 45,
    modules: [
      {
        id: 0,
        title: "Getting Started with Web Development",
        duration: "2h 30m",
        lessonCount: 8,
        lessons: [
          { id: '1-1', title: "Introduction to the Course", type: "video", duration: "12:30", locked: false },
          { id: '1-2', title: "Setting Up Your Environment", type: "video", duration: "18:45", locked: false },
          { id: '1-3', title: "Course Resources", type: "document", duration: "5 min read", locked: false },
          { id: '1-4', title: "Your First HTML Page", type: "video", duration: "22:15", locked: false }
        ]
      },
      {
        id: 1,
        title: "HTML Fundamentals",
        duration: "4h 15m",
        lessonCount: 12,
        lessons: [
          { id: '2-1', title: "HTML Document Structure", type: "video", duration: "15:20", locked: false },
          { id: '2-2', title: "Working with Text Elements", type: "video", duration: "20:35", locked: false },
          { id: '2-3', title: "Links and Navigation", type: "video", duration: "18:50", locked: false },
          { id: '2-4', title: "Images and Media", type: "video", duration: "25:15", locked: false },
          { id: '2-5', title: "HTML Forms", type: "video", duration: "30:20", locked: false }
        ]
      },
      {
        id: 2,
        title: "CSS Styling and Layouts",
        duration: "5h 45m",
        lessonCount: 15,
        lessons: [
          { id: '3-1', title: "CSS Basics and Selectors", type: "video", duration: "22:10", locked: true },
          { id: '3-2', title: "The Box Model", type: "video", duration: "18:30", locked: true },
          { id: '3-3', title: "Flexbox Layouts", type: "video", duration: "35:45", locked: true },
          { id: '3-4', title: "CSS Grid System", type: "video", duration: "40:20", locked: true }
        ]
      },
      {
        id: 3,
        title: "JavaScript Essentials",
        duration: "6h 20m",
        lessonCount: 18,
        lessons: [
          { id: '4-1', title: "Introduction to JavaScript", type: "video", duration: "16:45", locked: true },
          { id: '4-2', title: "Variables and Data Types", type: "video", duration: "24:30", locked: true },
          { id: '4-3', title: "Functions and Scope", type: "video", duration: "28:15", locked: true }
        ]
      }
    ]
  };

  const toggleModule = (moduleId) => {
    setExpandedModules(prev => 
      prev.includes(moduleId) ? prev.filter(id => id !== moduleId) : [...prev, moduleId]
    )
  };

  const handleLessonClick = (lessonId) => {
    //we can store the current lesson in the local storage
    setCurrentLesson(lessonId)
  };

  const isCompleted = (lessonId) => completedLessons.includes(lessonId)
  const isCurrent = (lessonId) => currentLesson === lessonId;

  return (
    <div className='min-h-screen'>
      {/* header */}
      <div className="bg-white border-b border-gray-200 sticky">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <h1 className="text-2xl font-semibold text-gray-900">
            {courseData.title}
          </h1>
          <div className="mt-3">
            <div className="flex items-center justify-between text-sm text-black mb-2">
              <span>Course Progress</span>
              <span className="font-semibold">{courseData.progress}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div className="bg-red-900 h-2 rounded-full transition-all duration-300" style={{width: `${courseData.progress}%`}}></div>
            </div>
          </div>
        </div>
      </div>

      {/* main content */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Course Module */}
        <div className="divide-y border rounded-xl border-gray-200 divide-gray-200">
          <button className='w-full text-left p-6 h-25'>
            <h1 className='text-red-800 text-2xl'>Course Content</h1>
            <h2 className='text-gray-500 text-lg'>12 lessons</h2>
          </button>
          {courseData.modules.map(module => {
            const isExpanded = expandedModules.includes(module.id)
            const completedCount = module.lessons.filter(l => isCompleted(l.id)).length;

            return (
              <div className="transition-all duration-200">
                {/* Module header */}
                <button onClick={() => toggleModule(module.id)} className="w-full px-6 py-5 flex items-center justify-between hover:bg-gray-50 transition-colors">
                  <div className="flex items-center gap-4 flex-1">
  
                    <div className="text-left flex-1">
                      <h3 className="text-lg font-semibold text-gray-900">{module.title}</h3>
                      <div className="flex items-center gap-4 mt-1 text-sm text-gray-500">
                        <span>{module.lessonCount} lessons</span>
                        <span className="text-sky-600 font-medium">
                          {completedCount}/{module.lessons.length} completed
                        </span>
                      </div>
                    </div>
                    <div className="flex space-x-5 text-gray-600">
                      <span className="flex items-center text-sm gap-1">
                          <FaClock className='text-red-900'/>
                          {module.duration}
                      </span>
                      {isExpanded ? <FaChevronUp /> : <FaChevronDown />}
                    </div>
                  </div>
                </button>

                {/* Lesson List */}
                {isExpanded && (
                  <div className="bg-gray-50 border px-6 border-gray-200">
                    {module.lessons.map((lesson, idx) => {
                      const completed = isCompleted(lesson.id)
                      const current = isCurrent(lesson.id)

                      return (
                        <button className={`w-full px-6 text-red-900 py-4 flex items-center gap-4 transition-colors ${
                          current ? 'rounded-lg text-white bg-gradient-to-br from-red-800 to-red-950' : ''
                        } `}>
                          <div className="flex items-center justify-center w-9 h-9">
                            {completed ? (<FaCheck className='text-green-600' /> ): lesson.type === 'video' ? (<IoPlayOutline className='' />) : (<FaFile className=''/>)
                            }
                          </div>

                          <div className="flex-1 text-left">
                            <div className="flex item-center gap-2">
                              <span className="text-xs font-medium text-gray-400">
                                {/* this will sub with module index and lesson index */}
                                {module.id + 1}.{idx + 1}
                              </span>
                              <h4 className={`${current ? 'text-white' : 'text-gray-900'}`}>
                                {lesson.title}
                              </h4>
                            </div>
                            <p className="text-sm text-gray-500 mt-1">
                              {lesson.duration}
                            </p>
                          </div>
                        </button>
                      )
                    })}
                  </div>
                )}
              </div>
            )
          })}
          <button className="w-full h-15 flex p-6 items-center justify-between">
            <button className='w-full text-white bg-gradient-to-br from-red-700 to-red-800 rounded-lg h-10'>Next Lesson</button>
          </button>
        </div>
      </div>
    </div>
  )
}

export default Module