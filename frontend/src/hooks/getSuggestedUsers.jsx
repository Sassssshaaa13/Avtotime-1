import React, { useEffect } from 'react'
import axios from 'axios'
import { serverURL } from '../App'
import { useDispatch, useSelector } from 'react-redux'
import { setSuggestedUsers, setUserData } from '../redux/userSlice'

function getSuggestedUsers() {
    const dispatch = useDispatch()
    const { userData } = useSelector(state => state.user)
    useEffect(() => {
        const fetchUser = async () => {
            try {
                const result = await axios.get(`${serverURL}/api/user/suggested`, { withCredentials: true })
                dispatch(setSuggestedUsers(result.data))
            } catch (error) {
            }
        }
        fetchUser()
    }, [userData])
}

export default getSuggestedUsers