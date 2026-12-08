import { useState } from "react";
import { useNavigate , useLocation } from "react-router-dom";
import API from "../components/FormSchema/api";
import { jwtDecode } from "jwt-decode";

function Login() {
//const[email, setEmail] = useState("")
//const[pass, setPass] = useState("")
const navigate = useNavigate();
const location=useLocation();

const [logindata, setLogindata] = useState({
email: "",
password: "",
});

function handlechange(e) {
e.preventDefault();
setLogindata({
...logindata,
[e.target.name]: e.target.value,
});
}

const handlesubmit = async (event) => {
event.preventDefault();
try{
      const response = await API.post("/api/auth/login", logindata)
      if(response.data.success === true){
        
        localStorage.setItem("token", response.data.token)
        const decode = jwtDecode(response.data.token)
        console.log(decode)
        if(decode.role=="admin"){
                 
        alert("login success");
        navigate("/admin/dashboard", {state: response.data.user})
        }else{
               
        alert("login success");
        navigate("/dashboard", {state: response.data.user})
        }
   
      }
    } catch(error){
      console.log(error.response.data);
    }
};
return (
<>
<div className="min-h-screen flex flex-col justify-center items-center bg-gradient-to-br from-emerald-100 via-green-200 to-teal-300 px-4 py-8">

    <div className="text-emerald-900 font-extrabold text-4xl sm:text-5xl mb-8 tracking-wide">
      Login
    </div>

    {/*
  <input type="email" required placeholder="Enter your email" value={email} onChange={(e)=>setEmail(e.target.value)}/>
  <input type="password" required placeholder="Enter your password" value={pass} onChange={(e)=>{setPass(e.target.value)} }/>
  <button type="submit" onClick={()=>console.log(email,pass)}>Submit</button>
  <button type="submit" onClick={()=>print()}>Submit</button>
  */}

    <form onSubmit={handlesubmit} className="flex flex-col gap-4 bg-white/95 backdrop-blur-md p-6 sm:p-10 rounded-3xl w-full max-w-md items-center shadow-2xl border border-white">

      <div className="text-2xl font-bold text-emerald-800 mb-3">
        Welcome Back!
      </div>

      <label htmlFor="username" className="font-semibold text-gray-700 text-left w-full text-sm">
        Email Address
      </label>

      <input
        type="email"
        required
        id="username"
        placeholder="Enter your email"
        name="email"
        onChange={handlechange}
        className="p-3 border border-gray-300 w-full rounded-xl mb-3 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 transition duration-200"
      />

      <label htmlFor="password" className="font-semibold text-gray-700 text-left w-full text-sm">
        Password
      </label>

      <input
        type="password"
        required
        id="password"
        placeholder="Enter your password"
        name="password"
        onChange={handlechange}
        className="p-3 border border-gray-300 w-full rounded-xl outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 transition duration-200"
      />

      <button type="submit" className="mt-5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold w-full px-10 py-3 rounded-xl shadow-lg hover:shadow-xl active:scale-95 transition duration-200">
        Login
      </button>

    </form>
  </div>
</>

);
}

export default Login;

{/*import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

function Login() {
  // const[email, setEmail] = useState("");
  // const[password, setPassword] = useState("");
  const location = useLocation();
  const [logindata, setLogindata] = useState({
    username:" ",
    password:" "
  })
  const navigate = useNavigate();
  function handlechange(e){
    e.preventDefault();
    setLogindata({
      ...logindata,
      [e.target.name]:e.target.value
  })
  }
  const formsubmit = (e) => {
    const registerdata = location.state
    e.preventDefault();
    console.log("Login data", logindata)
    console.log("Register data", registerdata)
    if(logindata.username===registerdata.name && logindata.password===registerdata.password){
      console.log("if success")
      navigate("/dashboard", {
        state: logindata
      })
    }else{
      console.log("Inavalid crendentials")
    }
  }
  return (
    <>
    {/* <input type="email" placeholder="Enter your email" required value={email} onChange={(e) => setEmail(e.target.value)} />
    <input type="password" placeholder="Enter your password" required value={password} onChange={(e) => setPassword(e.target.value)} />
    <button type="submit" onClick={ console.log({ email, password })}>Submit</button>
    <button type="submit" onClick={() => print()}>Submit</button>
    
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-600 to-green-600 px-3 sm:px-6 py-6 sm:py-10">

    <form onSubmit={formsubmit}   className="w-full max-w-md bg-white p-2 sm:p-8 rounded-2xl shadow-xl space-y-4 sm:space-y-5">
       <h1 className="text-2xl sm:text-3xl font-bold text-center text-blue-600 mb-5 sm:mb-6">
    Login
  </h1>
      <input type="text" placeholder="Enter your username" required name="username" onChange={handlechange} className="w-full min-w-0 border border-blue-500 rounded-lg px-3 sm:px-4 py-3 text-sm sm:text-base outline-none focus:border-green-500 focus:ring-2 focus:ring-green-200"/>
      <input type="password" placeholder="Enter your password" required name="password" onChange={handlechange} className="w-full min-w-0 border border-blue-500 rounded-lg px-3 sm:px-4 py-3 text-sm sm:text-base outline-none focus:border-green-500 focus:ring-2 focus:ring-green-200"/>
      <button type="submit" className="w-full py-3 text-sm sm:text-base bg-blue-600 text-white font-semibold rounded-lg hover:bg-indigo-700 active:scale-95 transition duration-200 shadow-md">Submit</button> 
    </form>
    </div>
    </>
    );
}

export default Login*/}