import React, {useState} from 'react'
import { FaAward, FaBookOpen, FaClock, FaPlay } from "react-icons/fa";

const CoursePage = () => {
  const [courses] = useState([
    {
      id: 1,
      title: "Complete Web Development",
      instructor: "Dr. Angela Yu",
      thumbnail: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&q=80",
      progress: 45,
      totalLessons: 52,
      completedLessons: 23,
      lastAccessed: "2 hours ago",
      duration: "42 hours",
      category: "Development"
    },
    {
      id: 2,
      title: "UI/UX Design Fundamentals",
      instructor: "Sarah Johnson",
      thumbnail: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&q=80",
      progress: 78,
      totalLessons: 35,
      completedLessons: 27,
      lastAccessed: "1 day ago",
      duration: "18 hours",
      category: "Design"
    },
    {
      id: 3,
      title: "Python for Data Science",
      instructor: "Jose Portilla",
      thumbnail: "https://images.unsplash.com/photo-1526379095098-d400fd0bf935?w=800&q=80",
      progress: 23,
      totalLessons: 68,
      completedLessons: 16,
      lastAccessed: "3 days ago",
      duration: "55 hours",
      category: "Data Science"
    },
    {
      id: 4,
      title: "Digital Marketing Masterclass",
      instructor: "Phil Ebiner",
      thumbnail: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80",
      progress: 100,
      totalLessons: 40,
      completedLessons: 40,
      lastAccessed: "5 hours ago",
      duration: "25 hours",
      category: "Marketing"
    },
    {
      id: 5,
      title: "React - The Complete Guide",
      instructor: "Maximilian Schwarzmüller",
      thumbnail: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&q=80",
      progress: 12,
      totalLessons: 58,
      completedLessons: 7,
      lastAccessed: "1 week ago",
      duration: "48 hours",
      category: "Development"
    },
    {
      id: 6,
      title: "Photography Masterclass",
      instructor: "Chris Parker",
      thumbnail: "https://images.unsplash.com/photo-1452587925148-ce544e77e70d?w=800&q=80",
      progress: 56,
      totalLessons: 45,
      completedLessons: 25,
      lastAccessed: "4 days ago",
      duration: "32 hours",
      category: "Photography"
    },
    {
      id: 7,
      title: "Machine Learning A-Z",
      instructor: "Kirill Eremenko",
      thumbnail: "https://images.unsplash.com/photo-1555255707-c07966088b7b?w=800&q=80",
      progress: 34,
      totalLessons: 72,
      completedLessons: 24,
      lastAccessed: "2 days ago",
      duration: "60 hours",
      category: "Data Science"
    },
    {
      id: 8,
      title: "Graphic Design Bootcamp",
      instructor: "Lindsay Marsh",
      thumbnail: "https://images.unsplash.com/photo-1626785774573-4b799315345d?w=800&q=80",
      progress: 67,
      totalLessons: 38,
      completedLessons: 25,
      lastAccessed: "6 hours ago",
      duration: "28 hours",
      category: "Design"
    }
  ]);

  const getCategoryColor = (category) => {
    const colors = {
      Development: 'bg-blue-100 text-blue-700',
      Design: 'bg-purple-100 text-purple-700',
      'Data Science': 'bg-green-100 text-green-700',
      Marketing: 'bg-orange-100 text-orange-700',
      Photography: 'bg-pink-100 text-pink-700'
    };
    return colors[category] || 'bg-gray-100 text-gray-700';
  }
  return (
    <div className='min-h-screen bg-gradient-to-br from-gray-50 to-gray-100'>
      {/* course grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg-px-8 py-8">
        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6'>
          {courses.map((course) => (
            <div key={course.id} className='bg-white rounded-lg shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden group border border-gray-200 flex flex-col'>
              {/* thumbnail */}
              <div className="relative overflow-hidden aspect-video">
                <img src={course.thumbnail} alt={course.title} className='w-full h-full object-cover group-hover:scale-105 transition-transform duration-500' />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                <span className={`absolute top-2 right-2 text-xs p-1 rounded-lg ${getCategoryColor(course.category)}`}>
                  {course.category}
                </span>
                {course.progress === 100 && (
                  <div className='absolute top-2 left-2 bg-green-700 text-white p-1.5 rounded-full'>
                    <FaAward className='h-10 w-10 text-white'/>
                  </div>
                )}
              </div>

              {/* content */}
              <div className="p-4 flex flex-col flex-1">
                  <h3 className="text-base cursor-pointer font-semibold text-gray-900 mb-1 line-clamp-2">
                    {course.title}
                  </h3>
                <p className="text-xs text-gray-600 mb-3">by {course.instructor}</p>

                {/* stats */}
                <div className="flex items-center gap-3 text-xs text-gray-500 mb-3">
                  <span className="flex items-center gap-1">
                    <FaBookOpen className='h-4 w-4 text-red-800'/>
                    {course.completedLessons} / {course.totalLessons}
                  </span>
                  <span className="flex items-center gap-1">
                    <FaClock className='h-4 w-4 text-red-800' />
                    {course.duration}
                  </span>
                </div>

                {/* progress bar */}
                <div className="mb-3 mt-auto">
                  <div className="flex items-center justify-between text-xs mb-1.5">
                    <span className="text-black font-medium">Progress</span>
                    <span className="text-black">{course.progress}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full overflow-hidden h-1.5">
                    <div className="bg-gradient-to-r from-red-900 to-blue-600 rounded-full transition-all duration-500 h-1.5" style={{width: `${course.progress}%`}}/>
                  </div>
                </div>

                {/* continue button */}
                {/* <button className="mt-auto w-full flex items-center justify-center gap-2 bg-gray-600/50 text-black px-3 py-3 rounded-lg font-medium text-sm transition-colors hover:bg-blue-700">
                  <FaPlay className='h-4 w-4 text-white' />
                  continue learning
                </button> */}
              </div>
              
            </div>
          ))}
        </div>

        {/* empty state */}
        {courses.length === 0 && (
          <div className="text-center py-16">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gray-100 rounded-full mb-4">
              <FaBookOpen className='h-12 w-12 text-red-400' />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No courses yet</h3>
            <p className="text-gray-600 mb-6">Start learning by enrolling in your first course</p>
            <button className="bg-gray-600/50 text-black px-6 py-3 rounded-lg font-medium transition-colors">Browse Courses</button>
          </div>
        )}
      </div>
    </div>
  )
}

export default CoursePage