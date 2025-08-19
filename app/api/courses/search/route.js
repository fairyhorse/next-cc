import { NextResponse } from 'next/server'

const fetchCourses = async () => {
    const res = await fetch('http:localhost:8000/courses')
    const courses = await res.json()
    return courses
}
const courses = await fetchCourses()

export async function GET(request) {
    const {searchParams} = new URL(request.url)
    const query = searchParams.get('query')
    const filteredCourses = courses.filter((course) => {
        return course.title.toLowerCase().includes(query.toLowerCase())
    })

    return NextResponse.json(filteredCourses)
}