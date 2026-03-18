import React from 'react'
import { useSelector } from 'react-redux'
import profile from '../assets/profile.png'
import { useNavigate } from 'react-router-dom'
import FollowButton from './FollowButton'

function OtherUser({user}) {
    const{userData}=useSelector(state=>state.user)
    const navigate=useNavigate()
    return(
        <div className='w-full h-[80px] flex items-center justify-between border-b-2 border-gray-800'>
                    <div className='flex items-center gap-[10px]'>

                        <div className='w-[50px] h-[50px] border-2 border-black rounded-full cursor-pointer overflow-hidden' onClick={()=>navigate(`/profile/${user.userName}`)}>
                            <img src={user.profileImage || profile} alt='' className='w-full object-cover'/>
                        </div>
                    <div>
                    <div className='text-[18px] text-white font-semibold truncate'>
                        {user.userName}
                    </div>
                    <div className='text-[15px] text-gray-400 font-semibold truncate'>
                        {user.name}</div>
            </div>
            </div>

        
            <FollowButton 
    tailwind={'px-[10px] w-[120px] py-[5px] h-[40px] bg-[white] rounded-2xl'} 
    targetUserId={user?._id}
/>


            </div>

    )
}

export default OtherUser