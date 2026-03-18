import React, { useEffect } from "react";
import { Route, Routes, Navigate } from 'react-router-dom';
import { useSelector } from "react-redux";


import SignUp from "./pages/SignUp";
import SignIn from "./pages/SignIn";
import ForgotPassword from "./pages/ForgotPassword";
import Home from './pages/Home';
import Profile from './pages/Profile';
import EditProfile from "./pages/EditProfile";
import Upload from "./pages/Upload";
import Loops from "./pages/Loops";


import useGetCurrentUser from "./hooks/getCurrentUser";
import useGetSuggestedUsers from "./hooks/getSuggestedUsers"; 
import useGetAllPost from "./hooks/getAllPost";
import useGetAllLoops from "./hooks/getAllLoops";
import { FaGrinBeamSweat } from "react-icons/fa";
import { RxAlignCenterHorizontally } from "react-icons/rx";
import Story from "./pages/Story";
import getAllStories from "./hooks/getAllStories";
import Messages from "./pages/Messages";
import MessageArea from "./pages/MessagesArea";
import {io} from 'socket.io-client';
import { setSocket } from "./redux/socketSlise";
import { useDispatch } from "react-redux";

export const serverURL = 'http://localhost:8000';

function App() {
  
  useGetCurrentUser();
  useGetSuggestedUsers(); 
  useGetAllPost();
  useGetAllLoops();
  getAllStories()

  const { userData } = useSelector(state => state.user);
   const { socket } = useSelector(state => state.socket);
   const dispatch = useDispatch();

  useEffect(()=>{
    if(userData){
      const socketIo=io(serverURL, {
        query: {
          userId: userData._id
        },
      })
dispatch(setSocket(socketIo))

socketIo.on('getOnlineUsers', (users)=>{
dispatch(setOnlineUsers(users))
console.log(users)
})

return ()=>socketIo.close()
    } else {
      if(socket){
        socket.close()
        dispatch(setSocket(null))
      }
    }
  }, [userData])
  
  return (
    <Routes>
      <Route path='/signup' element={!userData ? <SignUp/> : <Navigate to="/"/>} />
      <Route path='/signin' element={!userData ? <SignIn/> : <Navigate to="/"/>} />
      <Route path='/' element={userData ? <Home/> : <Navigate to="/signin"/>} />
      <Route path='/forgot-password' element={!userData ? <ForgotPassword/> : <Navigate to="/"/>} />
      
      <Route path='/editprofile' element={userData ? <EditProfile/> : <Navigate to="/signin"/>} />
      
      {/* Маршруты профиля */}
      <Route path='/profile/:userName' element={userData ? <Profile/> : <Navigate to="/signin"/>} />
      <Route path='/profile/:userName/loops' element={userData ? <Profile/> : <Navigate to="/signin"/>} />

      <Route path='/story/:userName' element={userData ? <Story/> : <Navigate to="/signin"/>} />
      
      <Route path='/upload' element={userData ? <Upload/> : <Navigate to="/signin"/>} />
      <Route path='/loops' element={userData ? <Loops/> : <Navigate to="/signin"/>} />

      {/* Сообщения */}
      <Route path='/messages' element={userData ? <Messages/> : <Navigate to="/signin"/>} />
      <Route path='/messagesArea' element={userData ? <MessageArea/> : <Navigate to="/signin"/>} />


      {/* Резервный маршрут для отлова ошибок 404 */}
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
}

export default App;