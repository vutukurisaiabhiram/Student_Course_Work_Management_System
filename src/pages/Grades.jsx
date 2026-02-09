import { useState, useEffect } from 'react'
import { useCourse } from '../context/CourseContext'

const gradeOptions = ['A+', 'A', 'B+', 'B', 'C+', 'C', 'D', 'F']

export default function Grades() {
  const { grades, internals, updateGrade, updateInternals, calculateCGPA } = useCourse()
  const [registeredCourses, setRegisteredCourses] = useState([])
  const [editingCourse, setEditingCourse] = useState(null)
  const [internalForm, setInternalForm] = useState({
    test1: '',
    test2: '',
    assignment: '',
    project: '',
  })

  useEffect(() => {
    const saved = localStorage.getItem('registeredCourses')
    if (saved) {
      setRegisteredCourses(JSON.parse(saved))
    }
  }, [])

  useEffect(() => {
    if (editingCourse) {
      const courseInternals = internals[editingCourse.id] || {}
      setInternalForm({
        test1: courseInternals.test1 || '',
        test2: courseInternals.test2 || '',
        assignment: courseInternals.assignment || '',
        project: courseInternals.project || '',
      })
    }
  }, [editingCourse, internals])

  const handleGradeChange = (courseId, grade) => {
    updateGrade(courseId, grade)
  }

  const handleInternalSubmit = (e) => {
    e.preventDefault()
    if (editingCourse) {
      updateInternals(editingCourse.id, internalForm)
      setEditingCourse(null)
      setInternalForm({ test1: '', test2: '', assignment: '', project: '' })
    }
  }

  const getGradeColor = (grade) => {
    const colors = {
      'A+': 'bg-green-100 text-green-800',
      'A': 'bg-green-100 text-green-800',
      'B+': 'bg-blue-100 text-blue-800',
      'B': 'bg-blue-100 text-blue-800',
      'C+': 'bg-yellow-100 text-yellow-800',
      'C': 'bg-yellow-100 text-yellow-800',
      'D': 'bg-orange-100 text-orange-800',
      'F': 'bg-red-100 text-red-800',
    }
    return colors[grade] || 'bg-gray-100 text-gray-800'
  }

  const calculateTotalInternals = (courseId) => {
    const courseInternals = internals[courseId] || {}
    const test1 = parseFloat(courseInternals.test1) || 0
    const test2 = parseFloat(courseInternals.test2) || 0
    const assignment = parseFloat(courseInternals.assignment) || 0
    const project = parseFloat(courseInternals.project) || 0
    return (test1 + test2 + assignment + project).toFixed(2)
  }

  const cgpa = calculateCGPA(registeredCourses)

  return (
    <div className="px-4 py-6 sm:px-0">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Grades & CGPA</h1>
        <p className="mt-2 text-gray-600">Manage your course grades and internals</p>
      </div>

      {/* CGPA Card */}
      <div className="mb-8 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-lg shadow-lg p-6 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-semibold mb-2">Current CGPA</h2>
            <p className="text-indigo-100">Based on {registeredCourses.length} registered courses</p>
          </div>
          <div className="text-5xl font-bold">{cgpa}</div>
        </div>
      </div>

      {/* Grades Table */}
      {registeredCourses.length > 0 ? (
        <div className="bg-white shadow rounded-lg overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-xl font-semibold text-gray-900">Course Grades</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Course Code
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Course Name
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Credits
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Internals
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Grade
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {registeredCourses.map((course) => {
                  const courseGrade = grades[course.id] || 'Not Assigned'
                  const totalInternals = calculateTotalInternals(course.id)
                  return (
                    <tr key={course.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                        {course.code}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-700">{course.name}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {course.credits}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {totalInternals > 0 ? `${totalInternals}/100` : 'Not Set'}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span
                          className={`px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${getGradeColor(
                            courseGrade
                          )}`}
                        >
                          {courseGrade}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                        <button
                          onClick={() => setEditingCourse(course)}
                          className="text-indigo-600 hover:text-indigo-900 mr-3"
                        >
                          Edit
                        </button>
                        <select
                          value={courseGrade}
                          onChange={(e) => handleGradeChange(course.id, e.target.value)}
                          className="text-sm border border-gray-300 rounded-md px-2 py-1"
                        >
                          <option value="Not Assigned">Select Grade</option>
                          {gradeOptions.map((grade) => (
                            <option key={grade} value={grade}>
                              {grade}
                            </option>
                          ))}
                        </select>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <div className="bg-white shadow rounded-lg p-12 text-center">
          <p className="text-gray-500">No courses registered. Register for courses to view grades.</p>
        </div>
      )}

      {/* Internal Marks Modal */}
      {editingCourse && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
          <div className="relative top-20 mx-auto p-5 border w-96 shadow-lg rounded-md bg-white">
            <div className="mt-3">
              <h3 className="text-lg font-medium text-gray-900 mb-4">
                Internal Marks - {editingCourse.code}
              </h3>
              <form onSubmit={handleInternalSubmit}>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700">
                      Test 1 (out of 25)
                    </label>
                    <input
                      type="number"
                      min="0"
                      max="25"
                      value={internalForm.test1}
                      onChange={(e) =>
                        setInternalForm({ ...internalForm, test1: e.target.value })
                      }
                      className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700">
                      Test 2 (out of 25)
                    </label>
                    <input
                      type="number"
                      min="0"
                      max="25"
                      value={internalForm.test2}
                      onChange={(e) =>
                        setInternalForm({ ...internalForm, test2: e.target.value })
                      }
                      className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700">
                      Assignment (out of 25)
                    </label>
                    <input
                      type="number"
                      min="0"
                      max="25"
                      value={internalForm.assignment}
                      onChange={(e) =>
                        setInternalForm({ ...internalForm, assignment: e.target.value })
                      }
                      className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700">
                      Project (out of 25)
                    </label>
                    <input
                      type="number"
                      min="0"
                      max="25"
                      value={internalForm.project}
                      onChange={(e) =>
                        setInternalForm({ ...internalForm, project: e.target.value })
                      }
                      className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
                    />
                  </div>
                </div>
                <div className="mt-6 flex justify-end space-x-3">
                  <button
                    type="button"
                    onClick={() => {
                      setEditingCourse(null)
                      setInternalForm({ test1: '', test2: '', assignment: '', project: '' })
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
