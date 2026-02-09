import { createContext, useContext, useState, useEffect } from 'react'

const CourseContext = createContext()

export function useCourse() {
  return useContext(CourseContext)
}

export function CourseProvider({ children }) {
  const [grades, setGrades] = useState({})
  const [internals, setInternals] = useState({})
  const [attendance, setAttendance] = useState({})

  useEffect(() => {
    const savedGrades = localStorage.getItem('courseGrades')
    const savedInternals = localStorage.getItem('courseInternals')
    const savedAttendance = localStorage.getItem('courseAttendance')
    
    if (savedGrades) setGrades(JSON.parse(savedGrades))
    if (savedInternals) setInternals(JSON.parse(savedInternals))
    if (savedAttendance) setAttendance(JSON.parse(savedAttendance))
  }, [])

  const updateGrade = (courseId, grade) => {
    const updated = { ...grades, [courseId]: grade }
    setGrades(updated)
    localStorage.setItem('courseGrades', JSON.stringify(updated))
  }

  const updateInternals = (courseId, internalData) => {
    const updated = { ...internals, [courseId]: internalData }
    setInternals(updated)
    localStorage.setItem('courseInternals', JSON.stringify(updated))
  }

  const updateAttendance = (courseId, attendanceData) => {
    const updated = { ...attendance, [courseId]: attendanceData }
    setAttendance(updated)
    localStorage.setItem('courseAttendance', JSON.stringify(updated))
  }

  const calculateCGPA = (registeredCourses) => {
    if (!registeredCourses || registeredCourses.length === 0) return '0.00'

    let totalPoints = 0
    let totalCredits = 0

    registeredCourses.forEach((course) => {
      const grade = grades[course.id]
      if (grade && grade !== 'Not Assigned') {
        const gradePoints = {
          'A+': 10, 'A': 9, 'B+': 8, 'B': 7, 'C+': 6, 'C': 5, 'D': 4, 'F': 0
        }
        const points = gradePoints[grade] || 0
        totalPoints += points * course.credits
        totalCredits += course.credits
      }
    })

    return totalCredits > 0 ? (totalPoints / totalCredits).toFixed(2) : '0.00'
  }

  const value = {
    grades,
    internals,
    attendance,
    updateGrade,
    updateInternals,
    updateAttendance,
    calculateCGPA,
  }

  return <CourseContext.Provider value={value}>{children}</CourseContext.Provider>
}
