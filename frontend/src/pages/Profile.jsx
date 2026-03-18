import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { serverURL } from '../App'
import { useDispatch, useSelector } from 'react-redux'
import { setProfileData, setUserData } from '../redux/userSlice'
import { MdOutlineKeyboardBackspace } from "react-icons/md";
import profile from '../assets/profile.png'
import Nav from '../components/Nav'
import FollowButton from '../components/FollowButton'
import Post from '../components/Post'
import { setSelectedUser } from '../redux/messageSlice'

function Profile() {
    const { userName } = useParams()
    const dispatch = useDispatch()
    const navigate = useNavigate()
    const [postType, setPostType] = useState('posts')
    const { profileData, userData } = useSelector(state => state.user)
    const { postData } = useSelector(state => state.post)

    const handleProfile = async () => {
        try {
            const result = await axios.get(`${serverURL}/api/user/getProfile/${userName}`, { withCredentials: true })
            dispatch(setProfileData(result.data))
        } catch (error) {
            console.error("Error fetching profile:", error)
        }
    }

    const handleLogOut = async () => {
        try {
            await axios.get(`${serverURL}/api/auth/signout`, { withCredentials: true })
            dispatch(setUserData(null))
            navigate('/login')
        } catch (error) {
            console.error("Logout failed:", error)
        }
    }

    useEffect(() => {
        handleProfile()
    }, [userName, dispatch])

    return (
        <div className='w-full min-h-screen bg-black'>
            {/* Header */}
            <div className='w-full h-[80px] flex justify-between items-center px-[30px] text-white'>
                <div onClick={() => navigate('/')} className="cursor-pointer">
                    <MdOutlineKeyboardBackspace className='text-white w-[25px] h-[25px]' />
                </div>
                <div className='font-semibold text-[20px]'>{profileData?.userName}</div>
                <div className='font-semibold cursor-pointer text-[20px] text-blue-500 hover:text-blue-400' onClick={handleLogOut}>
                    Выйти
                </div>
            </div>

            {/* Profile Info */}
            <div className='w-full h-auto flex items-start gap-[20px] lg:gap-[50px] pt-[20px] px-[10px] justify-center'>
                <div className='w-[80px] h-[80px] md:w-[140px] md:h-[140px] border-2 border-gray-800 rounded-full cursor-pointer overflow-hidden'>
                    <img src={profileData?.profileImage || profile} alt='Profile' className='w-full h-full object-cover' />
                </div>
                <div className='pt-2 text-white'>
                    <div className='font-semibold text-[22px]'>{profileData?.name}</div>
                    <div className='text-[17px] text-[#ffffffe8]'>{profileData?.profession || 'Новый Пользователь'}</div>
                    <div className='text-[17px] text-[#ffffffa1] italic'>{profileData?.bio}</div>
                </div>
            </div>

            {/* Stats Section */}
            <div className='w-full flex items-start justify-center gap-[30px] md:gap-[60px] px-[5%] pt-[40px] text-white'>

                {/* Posts */}
                <div className='flex flex-col items-center'>
                    <div className='text-[22px] md:text-[30px] font-semibold'>
                        {profileData?.posts?.length || 0}
                    </div>
                    <div className='text-[16px] md:text-[20px] text-[#ffffffc7]'>Посты</div>
                </div>

                {/* Followers */}
                <div className='flex flex-col items-center'>
                    <div className='flex items-center gap-[10px] md:gap-[15px]'>
                        <div className='flex relative w-[70px] h-[40px]'>
                            {profileData?.followers?.slice(0, 3).map((follower, index) => (
                                <div
                                    key={follower._id || index}
                                    className='w-[35px] h-[35px] md:w-[40px] md:h-[40px] border-2 border-black rounded-full overflow-hidden absolute'
                                    style={{ left: `${index * 14}px`, zIndex: (index + 1) * 10 }}
                                >
                                    
                                    <img src={follower?.profileImage || profile} className='w-full h-full object-cover' alt='' />
                                </div>
                            ))}
                        </div>
                        <div className='text-[22px] md:text-[30px] font-semibold'>
                            {profileData?.followers?.length || 0}
                        </div>
                    </div>
                    <div className='text-[16px] md:text-[20px] text-[#ffffffc7]'>Подписчики</div>
                </div>

                {/* Following */}
                <div className='flex flex-col items-center'>
                    <div className='flex items-center gap-[10px] md:gap-[15px]'>
                        <div className='flex relative w-[70px] h-[40px]'>
                            {profileData?.following?.slice(0, 3).map((followingUser, index) => (
                                <div
                                    key={followingUser._id || index}
                                    className='w-[35px] h-[35px] md:w-[40px] md:h-[40px] border-2 border-black rounded-full overflow-hidden absolute'
                                    style={{ left: `${index * 14}px`, zIndex: (index + 1) * 10 }}>
                                    <img src={followingUser?.profileImage || profile} className='w-full h-full object-cover' alt='' />
                                </div>
                            ))}
                        </div>
                        <div className='text-[22px] md:text-[30px] font-semibold'>
                            {profileData?.following?.length || 0}
                        </div>
                    </div>
                    <div className='text-[16px] md:text-[20px] text-[#ffffffc7]'>Подписки</div>
                </div>
            </div>

            {/* Action Buttons */}
            <div className='w-full min-h-[80px] flex flex-wrap justify-center items-center gap-[20px] mt-[20px]'>
                {profileData?._id === userData?._id ? (
                    <button
                        className='px-[20px] min-w-[150px] py-[5px] h-[40px] bg-white text-black font-semibold hover:bg-gray-200 transition-colors rounded-2xl'
                        onClick={() => navigate('/editprofile')}
                    >
                        Редактировать профиль
                    </button>
                ) : (
                    <>
                        <FollowButton
                            tailwind={'px-[20px] min-w-[150px] py-[5px] h-[40px] bg-white text-black font-semibold cursor-pointer rounded-2xl'}
                            targetUserId={profileData?._id} onFollowChange={handleProfile}
                        />
                        <button className='px-[20px] min-w-[150px] py-[5px] h-[40px] bg-white text-black font-semibold hover:bg-gray-200 transition-colors rounded-2xl'
                        onClick={()=>{dispatch(setSelectedUser(profileData)); navigate('/messagesArea')}}>
                            Сообщение
                        </button>
                    </>
                )}
            </div>

            {/* Nav Component Area */}
            <div className='w-full min-h-[50vh] flex justify-center mt-[20px]'>
                <div className='w-full max-w-[900px] flex flex-col items-center rounded-t-[30px] bg-white relative gap-[20px] pt-[30px] pb-[100px]'>

                    
                    {profileData?._id==userData._id && <div className='w-[80%] max-w-[500px] h-[80px] bg-[white] rounded-full flex justify-center items-center gap-[10px]'>

                        <div className={`${postType == 'posts' ? 'bg-black text-[white] shadow-2xl shadow-black' : ''} 
                w-[38%] h-[80%] flex justify-center items-center text-[17px] font-semibold hover:bg-black
            rounded-full hover:text-white cursor-pointer hover:shadow-2xl hover:shadow-black`}
                            onClick={() => setPostType('posts')}>Все посты</div>

                        <div className={`${postType == 'saved' ? 'bg-black text-[white] shadow-2xl shadow-black' : ''} 
                w-[38%] h-[80%] flex justify-center items-center text-[17px] font-semibold hover:bg-black
            rounded-full hover:text-white cursor-pointer hover:shadow-2xl hover:shadow-black`}
                            onClick={() => setPostType('saved')}>Сохраненное</div>
                    </div>}

                    <Nav />


                    {profileData?._id==userData._id && <> {postType == 'posts' && postData.map((post, index) => (
                        post.author?._id == profileData?._id && <Post key={index} post={post} />
                    ))}


                        {postType=='saved' && (
                            profileData?.saved?.length > 0 ? (
                                profileData.saved.map((post, index) => (
                                    <Post key={index} post={post} />
                                ))
                            ) : (
                                <p className="mt-10 text-gray-400">У вас пока нет сохраненных постов</p>
                            )
                        )}
                    </>
                    }





                    {profileData?._id!= userData._id && postData.map((post, index) => (
                        post.author?._id == profileData?._id && <Post key={index} post={post} />
                    ))}
                    


                </div>
            </div>
        </div>
    )
}

export default Profile