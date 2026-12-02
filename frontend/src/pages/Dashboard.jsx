import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import API from "../components/FormSchema/api";

function Dashboard() {
    const location = useLocation();
    const[userdata, setUserdata] = useState({ });
    // function displaydata(){
    //     setUserdata(location.state);
    //     console.log(userdata)
    // } 
    
    useEffect(()=>{
        setUserdata(location.state);
    },[])
    
    const checkendpoint = async ()=>{
        const response = await API.get("/api/users/get");
        console.log(response.data);
    }

    return ( 
        <>
            
            <button onClick={checkendpoint}>click me</button>
        </>
     );
}

export default Dashboard;


{/*import { useState ,useEffect} from "react";
import { useLocation } from "react-router-dom";
import API from "../components/FormSchema/api";
function Dashboard() {
    const location = useLocation();
    const[userData, setUserdata] = useState("");
   // function displaydata(){
    //    setUserdata(location.state);
      //  console.log(userData)
    //}
    useEffect(() => {
        setUserdata(location.state);
        console.log(userData);
    },[])
    const checkendpoint = async () => {
      const response = await API.get("/api/get");
      console.log(response.data);
    }
    return (
        <>
          <div>{userData.username}</div>
          <div>{userData.password}</div>
          <button onClick = {checkendpoint}>Click</button>
        </>
    );
}
export default Dashboard;*/}

{/*import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import API from "../components/FormSchema/api";
  
function Dashboard() {
    const location=useLocation();
    const[userdata,setUserdata]=useState("");
    // function displaydata(){
    //    setUserdata(location.state);
    //    console.log(userdata)
    // }    
    useEffect(()=>{
        setUserdata(location.state);
        console.log(userdata)
    },[])
    const checkendpoint=async()=>{
        const response=await API.get("/api/get");
        console.log(response.data);
    }
    return ( 
        <>
       
        <button onClick={checkendpoint}>click me</button>
        </>
     );
}

export default Dashboard;*/}