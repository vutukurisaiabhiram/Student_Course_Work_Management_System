import { useState, useEffect } from 'react'

const availableCourses = [
  {
    id: 1,
    code: 'CS301',
    name: 'Operating Systems',
    credits: 4,
    instructor: 'Dr. Smith',
    schedule: 'Mon, Wed 09:00-10:30',
    capacity: 50,
    enrolled: 35,
  },
  {
    id: 2,
    code: 'CS401',
    name: 'Artificial Intelligence & Machine Learning',
    credits: 4,
    instructor: 'Dr. Johnson',
    schedule: 'Tue, Thu 10:00-11:30',
    capacity: 45,
    enrolled: 28,
  },
  {
    id: 3,
    code: 'CS302',
    name: 'Computer Networks',
    credits: 3,
    instructor: 'Dr. Williams',
    schedule: 'Mon, Wed, Fri 14:00-15:00',
    capacity: 60,
    enrolled: 45,
  },
  {
    id: 4,
    code: 'CS201',
    name: 'Java Programming',
    credits: 3,
    instructor: 'Dr. Brown',
    schedule: 'Tue, Thu 11:00-12:30',
    capacity: 55,
    enrolled: 40,
  },
  {
    id: 5,
    code: 'CS202',
    name: 'Python Programming',
    credits: 3,
    instructor: 'Dr. Davis',
    schedule: 'Mon, Wed 13:00-14:30',
    capacity: 50,
    enrolled: 38,
  },
  {
    id: 6,
    code: 'CS303',
    name: 'Database Management Systems',
    credits: 4,
    instructor: 'Dr. Wilson',
    schedule: 'Tue, Thu 14:00-15:30',
    capacity: 48,
    enrolled: 32,
  },
]

export default function CourseRegistration() {
  const [courses, setCourses] = useState(availableCourses)
  const [registeredCourses, setRegisteredCourses] = useState([])
  const [searchTerm, setSearchTerm] = useState('')

  useEffect(() => {
    const saved = localStorage.getItem('registeredCourses')
    if (saved) {
      setRegisteredCourses(JSON.parse(saved))
    }
  }, [])

  const registerCourse = (course) => {
    if (registeredCourses.find((c) => c.id === course.id)) {
      alert('You are already registered for this course!')
      return
    }
    if (course.enrolled >= course.capacity) {
      alert('This course is full!')
      return
    }
    const updated = [...registeredCourses, course]
    setRegisteredCourses(updated)
    localStorage.setItem('registeredCourses', JSON.stringify(updated))
    
    // Update enrolled count
    setCourses((prev) =>
      prev.map((c) =>
        c.id === course.id ? { ...c, enrolled: c.enrolled + 1 } : c
      )
    )
  }

  const unregisterCourse = (courseId) => {
    const updated = registeredCourses.filter((c) => c.id !== courseId)
    setRegisteredCourses(updated)
    localStorage.setItem('registeredCourses', JSON.stringify(updated))
    
    // Update enrolled count
    setCourses((prev) =>
      prev.map((c) =>
        c.id === courseId ? { ...c, enrolled: c.enrolled - 1 } : c
      )
    )
  }

  const filteredCourses = courses.filter(
    (course) =>
      course.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      course.code.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <div className="px-4 py-6 sm:px-0">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Course Registration</h1>
        <p className="mt-2 text-gray-600">Browse and register for available courses</p>
      </div>

      {/* Registered Courses */}
      {registeredCourses.length > 0 && (
        <div className="mb-8 bg-white shadow rounded-lg p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">
            My Registered Courses ({registeredCourses.length})
          </h2>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {registeredCourses.map((course) => (
              <div
                key={course.id}
                className="border border-green-200 bg-green-50 rounded-lg p-4"
              >
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-semibold text-gray-900">{course.code}</h3>
                    <p className="text-sm text-gray-600">{course.name}</p>
                    <p className="text-xs text-gray-500 mt-1">{course.schedule}</p>
                  </div>
                  <button
                    onClick={() => unregisterCourse(course.id)}
                    className="text-red-600 hover:text-red-800 text-sm font-medium"
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Search */}
      <div className="mb-6">
        <input
          type="text"
          placeholder="Search courses by name or code..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
        />
      </div>

      {/* Available Courses */}
      <div className="bg-white shadow rounded-lg overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200">
          <h2 className="text-xl font-semibold text-gray-900">
            Available Courses ({filteredCourses.length})
          </h2>
        </div>
        <div className="divide-y divide-gray-200">
          {filteredCourses.map((course) => {
            const isRegistered = registeredCourses.find((c) => c.id === course.id)
            const isFull = course.enrolled >= course.capacity
            return (
              <div
                key={course.id}
                className="px-6 py-4 hover:bg-gray-50 transition-colors"
              >
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center">
                      <h3 className="text-lg font-semibold text-gray-900">
                        {course.code}
                      </h3>
                      <span className="ml-2 px-2 py-1 text-xs font-medium bg-indigo-100 text-indigo-800 rounded">
                        {course.credits} Credits
                      </span>
                    </div>
                    <p className="mt-1 text-gray-700">{course.name}</p>
                    <div className="mt-2 flex flex-wrap gap-4 text-sm text-gray-500">
                      <span>Instructor: {course.instructor}</span>
                      <span>Schedule: {course.schedule}</span>
                      <span>
                        {course.enrolled}/{course.capacity} enrolled
                      </span>
                    </div>
                  </div>
                  <div className="ml-4">
                    {isRegistered ? (
                      <span className="px-4 py-2 text-sm font-medium text-green-700 bg-green-100 rounded-md">
                        Registered
                      </span>
                    ) : isFull ? (
                      <span className="px-4 py-2 text-sm font-medium text-red-700 bg-red-100 rounded-md">
                        Full
                      </span>
                    ) : (
                      <button
                        onClick={() => registerCourse(course)}
                        className="px-4 py-2 text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 rounded-md transition-colors"
                      >
                        Register
                      </button>
                    )}
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
