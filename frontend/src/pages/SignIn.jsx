import React, { useState } from "react";
import '../index.css';
import лого_5 from '../assets/лого_5.jpg'
import лого_бел from '../assets/лого_бел.jpg'
import { IoMdEye } from "react-icons/io";
import { IoMdEyeOff } from "react-icons/io";
import axios from "axios";
import { serverURL } from "../App";
import {ClipLoader} from 'react-spinners'
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { setUserData } from "../redux/userSlice";



function SignIn() {

  const [inputClicked, setInputClicked] = useState({
    userName: false,
    password: false

  })


  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)


  const [userName, setUserName]=useState("")
  const [password, setPassword]=useState("")
  const [err, setError] = useState("")
  const navigate = useNavigate()
  const dispatch=useDispatch()


  const handleSignIn = async()=>{
    setLoading(true)
    setError("")
    try{
const result = await axios.post (`${serverURL}/api/auth/signin`,
  {userName, password}, {withCredentials:true})
  dispatch(setUserData(result.data))
  setLoading(false)
    } catch(error){
      console.log(error)
      setLoading(false)
      setError(error.response?.data?.message)
    }
  }

  return (

    /* цвет главного экрана сигнап */

    <div className='w-full h-screen bg-gradient-to-b from-black to-gray-900 flex flex-col justify-center items-center'>

      <div className='w-[90%] lg:max-w-[60%] h-[600px] bg-white
     rounded-2xl flex justify-center items-center overflow-hidden
    border-2 border-[#1a1f23]'>

        <div className='w-full lg:w-[50%]
    h-full bg-white flex flex-col items-center justify-center p-[10px] gap-[20px]'>



          <div className='flex gap-[10px] items-center text-[20px] font-semibold mt-[40px]'>
            <img src={лого_5} alt="" className='w-[70px] ' />
            <span>Войти</span>
          </div>


          <div className='relative flex items-center justify-start
     w-[90%] h-[50px] rounded-2xl border-2 border-black'
            onClick={() => setInputClicked({ ...inputClicked, userName: true })}>

            <label htmlFor="userName" className={`text-gray-700 absolute left-[20px]
       p-[5px] bg-white text-[15px] ${inputClicked.userName ? "top-[-15px]" : ""}`}>Введите имя пользователя</label>
            <input type="text" id="userName" className='w-[100%] h-[100%] rounded-2xl
   px-[20px] outline-none border-0' 
   required onChange={(e)=>setUserName(e.target.value)} value={userName} />

          </div>


          <div className='relative flex items-center justify-start
   w-[90%] h-[50px] rounded-2xl border-2 border-black'
            onClick={() => setInputClicked({ ...inputClicked, password: true })}>
            <label htmlFor="password" className={`text-gray-700 absolute left-[20px]
   p-[5px] bg-white text-[15px] ${inputClicked.password ? "top-[-15px]" : ""}`}>Введите пароль</label>
            <input type={showPassword ? "text" : "password"} id="password" className='w-[100%] h-[100%] rounded-2xl
   px-[20px] outline-none border-0' required onChange={(e)=>setPassword(e.target.value)} value={password}/>
            {!showPassword ? <IoMdEye className='absolute cursor-pointer right-[20px] w-[25px] h-[25px]' onClick={() => setShowPassword(true)} />
            : <IoMdEyeOff className='absolute cursor-pointer right-[20px] w-[25px] h-[25px]' onClick={() => setShowPassword(false)} />}
          </div>


              <div className="cursor-pointer justify-center" onClick={()=>navigate('/forgot-password')}>Забыли пароль?</div>

               {err && <p className="text-red-500">{err}</p>}

          <button className='w-[70%] px-[20px] py-[10px] bg-black text-white font-semibold h-[50px] cursor-pointer rounded-2xl mt-[10px]'
          onClick={handleSignIn} disabled={loading}>{loading?<ClipLoader size={30} color="white" />: 'Войти'}

</button>

          <p className="cursor-pointer text-gray-800" onClick={()=>navigate('/signup')}>Еще не имеете аккаунт? 
            <span className="border-b-2 border-b-black pb-[3px] text-black" onClick={handleSignIn}>        Зарегистрироваться</span></p>
        </div>
 
              {/* правая сторона регистрации (черный фон) */}
        <div className='md:w-[50%] h-full hidden lg:flex justify-center items-center bg-[#000000] 
        flex-col gap-[10px] text-white text-[16px] font-semibold rounded-l-[30px] shadow-2xl shadow-black'>

              <img src={лого_бел} alt="" className="w-[40%]" />

              <p>Не просто платформа, это AVTOTIME</p>
        </div>
      </div>
    </div>
  )
}



export default SignIn