import Course from "./components/Course"

const App = ({courses}) => {
  return (
    <div>
      {courses.map((x)=> <Course key={x.id} course={x} /> )}
    </div>
  )
}
console.log("in app")
export default App