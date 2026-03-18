import React, { useEffect } from 'react'
import axios from 'axios'
import { serverURL } from '../App'
import { useDispatch, useSelector } from 'react-redux'
import { setPostData } from '../redux/postSlice'
import { setLoopData } from '../redux/loopSlice'

function getAllLoops() {
    const dispatch = useDispatch()
    const { userData } = useSelector(state => state.user) 


    useEffect(() => {
        const fetchLoops = async () => {
            try {
                const result = await axios.get(`${serverURL}/api/loop/getAll`, { withCredentials: true })
                dispatch(setLoopData(result.data))
            } catch (error) {
                console.log(error)
            }
        }
        
        fetchLoops()
   
    }, [dispatch, userData]) 
}

export default getAllLoops