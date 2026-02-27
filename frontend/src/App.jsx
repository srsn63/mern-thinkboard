import React from 'react'
import {Routes , Route } from 'react-router-dom'
import HomePage from './pages/HomePage'
import CreatePage from './pages/CreatePage'
import NoteDetailPage from './pages/NoteDetailPage'
import Navbar from './components/Navbar'
import toast from 'react-hot-toast'

const App = () => {
  return (
     <div className="relative h-full w-full">
      <div className="absolute inset-0 -z-10 h-full w-full items-center px-5 py-24 [background:radial-gradient(125%_125%_at_50%_10%,#000_60%,#00FF9D40_100%)]" />
    {/* <button onClick={()=>toast.success("Hukka Hua")} className="text-red-500 p-4 bg-green-800 bg"  >Click Me </button> */}
    {/* if we want to use it to show error toast - */}
    {/* <button onClick={()=>toast.error("Hukka Hua")}>Click Me </button> */}
    {/* <button className="btn btn-outline"    onClick={()=>toast.success("Hukka Hua")}      >Click MEHH</button> <br /><br />
    <button className="btn btn-primary"    onClick={()=>toast.success("Hukka Hua")}      >Click MEHH</button> */}
      <Routes>
        <Route path="/" element={<HomePage/>}/>
        <Route path="/create" element={<CreatePage/>} />
        <Route  path="/note/:id" element={<NoteDetailPage/>}/>

      </Routes>


    </div>
  );
};

export default App
