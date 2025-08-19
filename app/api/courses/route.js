import { NextResponse } from 'next/server';
import { v4 as uuidv4 } from 'uuid';


const fetchCourses = async () => {
    const res = await fetch('http:localhost:8000/courses')
    const courses = await res.json()
    return courses
}
const courses = await fetchCourses()
console.log(courses);

export async function GET(request) {
  return NextResponse.json(courses);
}

export async function POST(request) {
  const { title, description, level, link } = await request.json();

  const newCourse = {
    id: uuidv4(),
    title,
    description,
    level,
    link,
  };

  courses.push(newCourse);

  return NextResponse.json(courses);
}