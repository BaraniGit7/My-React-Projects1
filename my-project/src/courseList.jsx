import Course from './course';
import juice from './assets/C.jpg';
import reactLogo from './assets/B.jpg';
import { useState,useEffect } from 'react';

function CourseList() {
  const [courses,setCourses] = useState ([
    {
      id: 1,
      name: "photo1",
      price: 100,
      image: reactLogo,
    },
    {
      id: 2,
      name: "css",
      price: 55,
      image: juice,
    },
    {
      id: 3,
      name: "js",
      price: 150,
      image: reactLogo,
    },
    {
        id:4,
        name:"reaCT",
        price:125,
        image:juice
    }
  ]);
  useEffect (()=>{
    console.log("useEffect is called")
  })
    
  
  function handleDelete(id){
    console.log(id);
    const newCourses = courses.filter((course)=>course.id!=id)
    setCourses(newCourses);
  }
  courses.sort((x,y)=>x.price-y.price)
  //const VCourses = courses.filter((course) => course.price < 120)
  const courseList = courses.map((course )=>
    <Course
      key={course.id}
      name={course.name}
      image={course.image}
      price={course.price}
      delete={handleDelete}
      id={course.id}
    />
  );

  return (
    <div>
      {courseList}
    </div>
  );

}
export default CourseList;
