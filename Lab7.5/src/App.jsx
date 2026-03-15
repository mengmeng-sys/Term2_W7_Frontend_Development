import { useState } from "react";
import './App.css'
function App (){
  const [formData,setFormData]=useState({username:"",email:""});
  const handleSubmit = (e)=>{
    e.preventDefault();
    localStorage.setItem("session",JSON.stringify(formData));
    alert("Data Saved to Local Storage!");
  }
  return(
    <>
      <form onSubmit={handleSubmit} className="p-10 flex flex-col gap-4">
          <input 
            type="text" 
            placeholder="Name"
            onChange={(e)=>setFormData({...formData,username:e.target.value})}
          />
          <input 
            type="text" 
            placeholder="Email"
            onChange={(e)=>setFormData({...formData,email:e.target.value})}
          />
          <button type="submit" className="bg-black text-blue-500 p-2">Save Session</button>
          
      </form>
    
    </>
  )
}
export default App;
