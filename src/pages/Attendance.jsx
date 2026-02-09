import { useState, useEffect } from 'react'
import { useCourse } from '../context/CourseContext'

export default function Attendance() {
  const { attendance, updateAttendance } = useCourse()
  const [registeredCourses, setRegisteredCourses] = useState([])
  const [selectedCourse, setSelectedCourse] = useState(null)
  const [attendanceForm, setAttendanceForm] = useState({
    totalClasses: '',
    attendedClasses: '',
  })

  useEffect(() => {
    const saved = localStorage.getItem('registeredCourses')
    if (saved) {
      setRegisteredCourses(JSON.parse(saved))
    }
  }, [])

  useEffect(() => {
    if (selectedCourse) {
      const courseAttendance = attendance[selectedCourse.id] || {}
      setAttendanceForm({
        totalClasses: courseAttendance.totalClasses || '',
        attendedClasses: courseAttendance.attendedClasses || '',
      })
    }
  }, [selectedCourse, attendance])

  const handleAttendanceSubmit = (e) => {
    e.preventDefault()
    if (selectedCourse) {
      const total = parseFloat(attendanceForm.totalClasses) || 0
      const attended = parseFloat(attendanceForm.attendedClasses) || 0
      const percentage = total > 0 ? ((attended / total) * 100).toFixed(2) : 0

      updateAttendance(selectedCourse.id, {
        totalClasses: total,
        attendedClasses: attended,
        percentage: parseFloat(percentage),
      })
      setSelectedCourse(null)
      setAttendanceForm({ totalClasses: '', attendedClasses: '' })
    }
  }

  const getAttendancePercentage = (courseId) => {
    const courseAttendance = attendance[courseId]
    if (!courseAttendance || !courseAttendance.totalClasses) return null
    return courseAttendance.percentage || 0
  }

  const getAttendanceStatus = (percentage) => {
    if (percentage === null) return { text: 'Not Set', color: 'bg-gray-100 text-gray-800' }
    if (percentage >= 75) return { text: 'Good', color: 'bg-green-100 text-green-800' }
    if (percentage >= 60) return { text: 'Warning', color: 'bg-yellow-100 text-yellow-800' }
    return { text: 'Critical', color: 'bg-red-100 text-red-800' }
  }

  return (
    <div className="px-4 py-6 sm:px-0">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Attendance</h1>
        <p className="mt-2 text-gray-600">Track your attendance for each course</p>
      </div>

      {registeredCourses.length > 0 ? (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {registeredCourses.map((course) => {
            const percentage = getAttendancePercentage(course.id)
            const status = getAttendanceStatus(percentage)
            const courseAttendance = attendance[course.id] || {}

            return (
              <div
                key={course.id}
                className="bg-white shadow rounded-lg p-6 hover:shadow-lg transition-shadow"
              >
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">{course.code}</h3>
                    <p className="text-sm text-gray-600">{course.name}</p>
                  </div>
                  <span
                    className={`px-2 py-1 text-xs font-semibold rounded-full ${status.color}`}
                  >
                    {status.text}
                  </span>
                </div>

                {percentage !== null ? (
                  <div className="space-y-3">
                    <div>
                      <div className="flex justify-between text-sm text-gray-600 mb-1">
                        <span>Attendance</span>
                        <span className="font-semibold">{percentage}%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div
                          className={`h-2 rounded-full ${
                            percentage >= 75
                              ? 'bg-green-500'
                              : percentage >= 60
                              ? 'bg-yellow-500'
                              : 'bg-red-500'
                          }`}
                          style={{ width: `${Math.min(percentage, 100)}%` }}
                        ></div>
                      </div>
                    </div>
                    <div className="text-sm text-gray-600">
                      <p>
                        Attended: {courseAttendance.attendedClasses || 0} /{' '}
                        {courseAttendance.totalClasses || 0} classes
                      </p>
                    </div>
                  </div>
                ) : (
                  <p className="text-sm text-gray-500 mb-4">No attendance data recorded</p>
                )}

                <button
                  onClick={() => setSelectedCourse(course)}
                  className="mt-4 w-full px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 text-sm font-medium"
                >
                  {percentage !== null ? 'Update Attendance' : 'Add Attendance'}
                </button>
              </div>
            )
          })}
        </div>
      ) : (
        <div className="bg-white shadow rounded-lg p-12 text-center">
          <p className="text-gray-500">No courses registered. Register for courses to track attendance.</p>
        </div>
      )}

      {/* Attendance Form Modal */}
      {selectedCourse && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
          <div className="relative top-20 mx-auto p-5 border w-96 shadow-lg rounded-md bg-white">
            <div className="mt-3">
              <h3 className="text-lg font-medium text-gray-900 mb-4">
                Attendance - {selectedCourse.code}
              </h3>
              <form onSubmit={handleAttendanceSubmit}>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700">
                      Total Classes Conducted
                    </label>
                    <input
                      type="number"
                      min="0"
                      value={attendanceForm.totalClasses}
                      onChange={(e) =>
                        setAttendanceForm({
                          ...attendanceForm,
                          totalClasses: e.target.value,
                        })
                      }
                      className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700">
                      Classes Attended
                    </label>
                    <input
                      type="number"
                      min="0"
                      max={attendanceForm.totalClasses || 999}
                      value={attendanceForm.attendedClasses}
                      onChange={(e) =>
                        setAttendanceForm({
                          ...attendanceForm,
                          attendedClasses: e.target.value,
                        })
                      }
                      className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
                      required
                    />
                  </div>
                  {attendanceForm.totalClasses && attendanceForm.attendedClasses && (
                    <div className="bg-indigo-50 p-3 rounded-md">
                      <p className="text-sm text-indigo-800">
                        Attendance:{' '}
                        <span className="font-semibold">
                          {(
                            (parseFloat(attendanceForm.attendedClasses) /
                              parseFloat(attendanceForm.totalClasses)) *
                            100
                          ).toFixed(2)}
                          %
                        </span>
                      </p>
                    </div>
                  )}
                </div>
                <div className="mt-6 flex justify-end space-x-3">
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedCourse(null)
                      setAttendanceForm({ totalClasses: '', attendedClasses: '' })
                    }}
                    className="px-4 py-2 bg-gray-200 text-gray-700 rounded-md hover:bg-gray-300"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700"
                  >
                    Save
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
