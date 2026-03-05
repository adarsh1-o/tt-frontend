import axios from 'axios';
import { useState } from 'react';
function Reg() {
    const[data,setdata]=useState({
        username:"",
        email:"",
        password:""
    }
)
const changeName=(e)=>{
    setdata({...data,[e.target.name]:e.target.value})
}
const submit=async   ()=>{
    try{
        const res=await axios.post("http://localhost:8080/api/register",data)
        console.log(res.data);
    }
   
    catch(error_){
        alert(error_.response?.data||"error");
    }
}
    return (
        <>
        <h1>i am App</h1>
        <input onChange={changeName} name="username" placeholder='username' />
        <input onChange={changeName} name="email" placeholder='email' />
        <input onChange={changeName} name="password" placeholder='password' />
        <button onClick={submit}>Submit</button>
        </>
    )
}
export default Reg;
