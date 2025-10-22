import { useState } from 'react'
import Quiz from './Quiz'
import Module from './Modules'
import CoursePage from './CoursePage'



function App() {
  const [count, setCount] = useState(0)

  return (
    <div className='h-screen'>
     {/* <Quiz /> */}
     {/* <Module /> */}
     <CoursePage />
    </div>
  )
}

export default App
