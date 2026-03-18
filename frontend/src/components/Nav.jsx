import React from 'react'
import { GoHomeFill } from "react-icons/go";
import { FiSearch } from "react-icons/fi";
import { RxVideo } from "react-icons/rx";
import { FiPlusSquare } from "react-icons/fi";
import profile from '../assets/profile.png'
import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';


function Nav() {
    const navigate = useNavigate()
    const { userData } = useSelector(state => state.user)

    return (
        /* Контейнер навигации */
        <div className='w-[90%] max-w-[450px] h-[70px] bg-black flex justify-around items-center fixed bottom-[20px] left-1/2 -translate-x-1/2 rounded-full shadow-2xl shadow-black z-[100] border border-gray-800'>
            
            <div className='cursor-pointer' onClick={() => navigate('/')}>
                <GoHomeFill className='text-white w-[25px] h-[25px]'/>
            </div>
            
            <div className='cursor-pointer'>
                <FiSearch className='text-white w-[25px] h-[25px]'/>
            </div>
            
            <div className='cursor-pointer'>
                <FiPlusSquare className='text-white w-[25px] h-[25px]' onClick={()=>navigate('/upload')}/>
            </div>
            
            <div className='cursor-pointer' onClick={()=>navigate('loops')}>
                <RxVideo className='text-white w-[28px] h-[28px]'/>
            </div>
            
            {/* Кнопка профиля */}
            <div 
                className='w-[40px] h-[40px] border-2 border-gray-700 rounded-full cursor-pointer overflow-hidden' 
                onClick={() => navigate(`/profile/${userData?.userName}`)}
            >
                <img src={userData.profileImage || profile} alt="profile" className='w-full h-full object-cover' />
            </div>
        </div>
    )
}

export default Nav