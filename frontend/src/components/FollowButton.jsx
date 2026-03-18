import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { serverURL } from '../App'
import axios from 'axios'
import { toggleFollow } from '../redux/userSlice'

function FollowButton({targetUserId, tailwind, onFollowChange}) {
    const {following}=useSelector(state=>state.user)
    const isFollowing=following.includes(targetUserId)
    const dispatch=useDispatch()
    const handleFollow = async()=>{
        try{
            const result = await axios.get(`${serverURL}/api/user/follow/${targetUserId}`,{withCredentials:true})
            if(onFollowChange){
                onFollowChange()
            }
            dispatch(toggleFollow(targetUserId))
        } catch (error) {
            console.log(error)
        }
    }
    return(
        <button className={tailwind} onClick={handleFollow}>
            {isFollowing?'Подписки': 'Подписаться'}
        </button>
    )
}

export default FollowButton