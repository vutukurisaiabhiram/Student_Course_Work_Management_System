import { useState, useEffect } from 'react'
import { useCourse } from '../context/CourseContext'

const timeSlots = [
  '08:00',
  '09:00',
  '10:00',
  '11:00',
  '12:00',
  '13:00',
  '14:00',
  '15:00',
  '16:00',
  '17:00',
]

const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday']

function parseSchedule(schedule) {
  // Parse schedule like "Mon, Wed 10:00-11:30"
  const parts = schedule.split(' ')
  const dayPart = parts[0]
  const timePart = parts.slice(1).join(' ')
  
  const dayMap = {
    Mon: 'Monday',
    Tue: 'Tuesday',
    Wed: 'Wednesday',
    Thu: 'Thursday',
    Fri: 'Friday',
  }
  
  const scheduleDays = dayPart.split(',').map((d) => dayMap[d.trim()])
  const [startTime, endTime] = timePart.split('-')
  
  return { days: scheduleDays, startTime: startTime.trim(), endTime: endTime.trim() }
}

export default function Timetable() {
  const { grades, attendance } = useCourse()
  const [registeredCourses, setRegisteredCourses] = useState([])
  const [viewMode, setViewMode] = useState('week') // 'week' or 'list'

  useEffect(() => {
    const saved = localStorage.getItem('registeredCourses')
    if (saved) {
      setRegisteredCourses(JSON.parse(saved))
    }
  }, [])

  const getCoursesForDayAndTime = (day, timeSlot) => {
    return registeredCourses.filter((course) => {
      try {
        const schedule = parseSchedule(course.schedule)
        if (!schedule.days.includes(day)) return false
        
        const courseStart = schedule.startTime.split(':')
        const courseStartHour = parseInt(courseStart[0])
        const slotHour = parseInt(timeSlot.split(':')[0])
        
        // Check if time slot falls within course time
        return slotHour >= courseStartHour && slotHour < courseStartHour + 2
      } catch {
        return false
      }
    })
  }

  const getCourseColor = (courseId) => {
    const colors = [
      'bg-blue-100 border-blue-300 text-blue-800',
      'bg-green-100 border-green-300 text-green-800',
      'bg-purple-100 border-purple-300 text-purple-800',
      'bg-yellow-100 border-yellow-300 text-yellow-800',
      'bg-pink-100 border-pink-300 text-pink-800',
      'bg-indigo-100 border-indigo-300 text-indigo-800',
    ]
    return colors[courseId % colors.length]
  }

  if (registeredCourses.length === 0) {
    return (
      <div className="px-4 py-6 sm:px-0">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Timetable</h1>
          <p className="mt-2 text-gray-600">View your course schedule</p>
        </div>
        <div className="bg-white shadow rounded-lg p-12 text-center">
          <svg
            className="mx-auto h-12 w-12 text-gray-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
            />
          </svg>
          <h3 className="mt-2 text-sm font-medium text-gray-900">No courses registered</h3>
          <p className="mt-1 text-sm text-gray-500">
            Register for courses to view your timetable.
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="px-4 py-6 sm:px-0">
      <div className="mb-8 flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Timetable</h1>
          <p className="mt-2 text-gray-600">Your weekly course schedule</p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => setViewMode('week')}
            className={`px-4 py-2 rounded-md text-sm font-medium ${
              viewMode === 'week'
                ? 'bg-indigo-600 text-white'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            Week View
          </button>
          <button
            onClick={() => setViewMode('list')}
            className={`px-4 py-2 rounded-md text-sm font-medium ${
              viewMode === 'list'
                ? 'bg-indigo-600 text-white'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            List View
          </button>
        </div>
      </div>

      {viewMode === 'week' ? (
        <div className="bg-white shadow rounded-lg overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider w-24">
                    Time
                  </th>
                  {days.map((day) => (
                    <th
                      key={day}
                      className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                    >
                      {day}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {timeSlots.map((timeSlot) => (
                  <tr key={timeSlot}>
                    <td className="px-4 py-3 whitespace-nowrap text-sm font-medium text-gray-900">
                      {timeSlot}
                    </td>
                    {days.map((day) => {
                      const courses = getCoursesForDayAndTime(day, timeSlot)
                      return (
                        <td key={day} className="px-2 py-2 align-top">
                          {courses.map((course) => (
                            <div
                              key={course.id}
                              className={`mb-1 p-2 rounded border text-xs ${getCourseColor(
                                course.id
                              )}`}
                            >
                              <div className="font-semibold">{course.code}</div>
                              <div className="text-xs opacity-75">{course.name}</div>
                              <div className="text-xs opacity-75 mt-1">
                                {course.schedule.split(' ').slice(1).join(' ')}
                              </div>
                              {grades[course.id] && (
                                <div className="text-xs font-semibold mt-1">
                                  Grade: {grades[course.id]}
                                </div>
                              )}
                              {attendance[course.id] && (
                                <div className="text-xs mt-1">
                                  Attendance: {attendance[course.id].percentage?.toFixed(1)}%
                                </div>
                              )}
                            </div>
                          ))}
                        </td>
                      )
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <div className="bg-white shadow rounded-lg divide-y divide-gray-200">
          {registeredCourses.map((course) => (
            <div key={course.id} className="p-6 hover:bg-gray-50">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center">
                    <h3 className="text-lg font-semibold text-gray-900">
                      {course.code}
                    </h3>
                    <span className="ml-3 px-2 py-1 text-xs font-medium bg-indigo-100 text-indigo-800 rounded">
                      {course.credits} Credits
                    </span>
                  </div>
                  <p className="mt-1 text-gray-700">{course.name}</p>
                  <div className="mt-3 flex flex-wrap gap-4 text-sm text-gray-500">
                    <span className="flex items-center">
                      <svg
                        className="w-4 h-4 mr-1"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                        />
                      </svg>
                      {course.schedule}
                    </span>
                    <span className="flex items-center">
                      <svg
                        className="w-4 h-4 mr-1"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                        />
                      </svg>
                      {course.instructor}
                    </span>
                    {grades[course.id] && (
                      <span className="flex items-center">
                        <svg
                          className="w-4 h-4 mr-1"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                          />
                        </svg>
                        Grade: {grades[course.id]}
                      </span>
                    )}
                    {attendance[course.id] && (
                      <span className="flex items-center">
                        <svg
                          className="w-4 h-4 mr-1"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"
                          />
                        </svg>
                        Attendance: {attendance[course.id].percentage?.toFixed(1)}%
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
