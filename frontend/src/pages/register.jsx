import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { registerschema } from "../components/FormSchema/registerschema";
import { useNavigate } from "react-router-dom";
import API from "../components/FormSchema/api";

function Register() {
    const navigate = useNavigate();
    const {register, handleSubmit, formState:{errors}} = useForm({
        resolver: zodResolver(registerschema)
    })
    const onSubmit1 = async (data)=>{
        try{
            const response = await API.post("/api/users/register",
                data
            )
            if(response.data.success===true){
                alert("register success");
                navigate("/")
            }else{
                console.log(response.data)
            }
        }catch(error){
            console.log(error.response.data)
        }
       
    }
    return ( 
        <div className="min-h-screen w-full flex justify-center items-center bg-gradient-to-br from-emerald-100 via-green-200 to-teal-300 px-4 py-8">
            <form onSubmit={handleSubmit(onSubmit1)} className="flex flex-col gap-3 bg-white p-6 sm:p-10 rounded-3xl shadow-2xl shadow-emerald-900/20 border border-white w-full max-w-md">

                <h1 className="text-3xl font-extrabold text-emerald-800 text-center mb-4">
                    Create Account
                </h1>

                <input type="text"  placeholder="Enter you name"  {...register("name")} className="border border-gray-300 p-3 rounded-xl w-full outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 transition duration-200"/>
                <p className="text-red-500 text-sm">{errors.name?.message}</p>

                <input type="email"  placeholder="Enter you email"  {...register("email")} className="border border-gray-300 p-3 rounded-xl w-full outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 transition duration-200"/>
                <p className="text-red-500 text-sm">{errors.email?.message}</p>

                <input type="password"  placeholder="Enter you password"  {...register("password")} className="border border-gray-300 p-3 rounded-xl w-full outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 transition duration-200"/>
                <p className="text-red-500 text-sm">{errors.password?.message}</p>

                <input type="number"  placeholder="Enter you age"  {...register("age")} className="border border-gray-300 p-3 rounded-xl w-full outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 transition duration-200"/>
                <p className="text-red-500 text-sm">{errors.age?.message}</p>

                <button type="submit" className="bg-emerald-600 hover:bg-emerald-700 rounded-xl text-white font-bold py-3 mt-3 shadow-lg hover:shadow-xl active:scale-95 transition duration-200">
                    Register
                </button>
            </form>
        </div>

     );
}

export default Register;