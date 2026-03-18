import React, { useState } from 'react'
import profile from '../assets/profile.png'
import VideoPlayer from './VideoPlayer'
import { GoHeart, GoHeartFill } from "react-icons/go";
import { MdOutlineComment, MdOutlineBookmarkBorder, MdOutlineBookmark } from "react-icons/md";
import { IoSendSharp } from "react-icons/io5";
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { serverURL } from '../App';
import { setPostData } from '../redux/postSlice';
import { setUserData } from '../redux/userSlice';
import FollowButton from './FollowButton';

function Post({ post }) {
    const { userData } = useSelector(state => state.user)
    const { postData } = useSelector(state => state.post)
    const [showComment, setShowComment] = useState(false) // по умолчанию скрываем для чистоты
    const [message, setMessage] = useState('')
    const navigate = useNavigate()
    const dispatch = useDispatch()

    const handleLike = async () => {
        try {
            const result = await axios.get(`${serverURL}/api/post/like/${post._id}`, { withCredentials: true })
            const updatedPost = result.data
            const updatedPosts = postData.map(p => p._id === post._id ? updatedPost : p)
            dispatch(setPostData(updatedPosts))
        } catch (error) {
            console.log(error)
        }
    }

    const handleComment = async () => {
        if (!message.trim()) return;
        try {
            const result = await axios.post(`${serverURL}/api/post/comment/${post._id}`, { message }, { withCredentials: true })
            const updatedPost = result.data
            const updatedPosts = postData.map(p => p._id === post._id ? updatedPost : p)
            dispatch(setPostData(updatedPosts))
            setMessage('')
        } catch (error) {
            console.log(error)
        }
    }

    const handleSaved = async () => {
        try {
            const result = await axios.get(`${serverURL}/api/post/saved/${post._id}`, { withCredentials: true })
            dispatch(setUserData(result.data))
        } catch (error) {
            console.log(error)
        }
    }

    return (
        <div className='w-[95%] sm:w-[90%] max-w-[600px] flex flex-col bg-white shadow-xl rounded-2xl overflow-hidden pb-2 mb-6'>
            
            {/* HEADER */}
            <div className='w-full h-[60px] flex justify-between items-center px-4'>
                <div className='flex items-center gap-3 cursor-pointer' onClick={() => navigate(`/profile/${post.author?.userName}`)}>
                    <div className='w-[40px] h-[40px] border border-gray-200 rounded-full overflow-hidden'>
                        <img src={post.author?.profileImage || profile} alt="avatar" className='w-full h-full object-cover' />
                    </div>
                    <div className='font-bold text-[15px]'>
                        {post.author?.userName}
                    </div>
                </div>
                {userData?._id !== post.author?._id && (
                    <FollowButton 
                        tailwind={'px-4 py-1.5 bg-black text-white rounded-lg text-[13px] font-medium'}
                        targetUserId={post.author?._id}
                    />
                )}
            </div>

            {/* MEDIA AREA */}
            <div className='w-full bg-gray-50 flex items-center justify-center min-h-[200px]'>
                {post.mediaType === 'image' && (
                    <img 
                        src={post.media} 
                        alt='post' 
                        className='w-full max-h-[600px] object-contain block' 
                    />
                )}

                {post.mediaType === 'video' && (
                    <div className='w-full max-w-[450px]'>
                        <VideoPlayer media={post.media} />
                    </div>
                )}
            </div>

            {/* ACTIONS */}
            <div className='w-full flex justify-between items-center px-4 pt-3'>
                <div className='flex items-center gap-4'>
                    <div className='flex items-center gap-1.5'>
                        {post.likes.includes(userData?._id) ? (
                            <GoHeartFill className='w-7 h-7 cursor-pointer text-red-500 scale-110 transition-transform' onClick={handleLike} />
                        ) : (
                            <GoHeart className='w-7 h-7 cursor-pointer hover:text-gray-600' onClick={handleLike} />
                        )}
                        <span className='font-medium text-sm'>{post.likes?.length}</span>
                    </div>
                    <div className='flex items-center gap-1.5 cursor-pointer' onClick={() => setShowComment(prev => !prev)}>
                        <MdOutlineComment className='w-7 h-7 hover:text-gray-600' />
                        <span className='font-medium text-sm'>{post.comments?.length}</span>
                    </div>
                </div>
                <div onClick={handleSaved} className="cursor-pointer">
                    {userData?.saved?.some(item => (typeof item === 'string' ? item : item._id) === post?._id) ? (
                        <MdOutlineBookmark className='w-7 h-7 text-black' />
                    ) : (
                        <MdOutlineBookmarkBorder className='w-7 h-7 text-black' />
                    )}
                </div>
            </div>

            {/* CAPTION */}
            {post.caption && (
                <div className='w-full px-4 mt-2 text-sm'>
                    <span className='font-bold mr-2'>{post.author?.userName}</span>
                    <span>{post.caption}</span>
                </div>
            )}

            {/* COMMENTS SECTION */}
            {showComment && (
                <div className='w-full mt-3 border-t border-gray-100'>
                    {/* Input */}
                    <div className='flex items-center gap-3 p-3'>
                        <div className='w-8 h-8 rounded-full overflow-hidden shrink-0'>
                            <img src={userData?.profileImage || profile} alt="me" className='w-full h-full object-cover' />
                        </div>
                        <div className='flex-1 relative'>
                            <input 
                                type="text" 
                                className='w-full bg-gray-100 rounded-full px-4 py-2 text-sm outline-none pr-10'
                                placeholder='Добавьте комментарий...' 
                                value={message}
                                onChange={(e) => setMessage(e.target.value)}
                                onKeyDown={(e) => e.key === 'Enter' && handleComment()}
                            />
                            <button 
                                className='absolute right-3 top-1/2 -translate-y-1/2 text-blue-500 disabled:opacity-50'
                                onClick={handleComment}
                                disabled={!message.trim()}
                            >
                                <IoSendSharp className='w-4 h-4' />
                            </button>
                        </div>
                    </div>

                    {/* List */}
                    <div className='max-h-[200px] overflow-y-auto px-4'>
                        {post.comments?.map((com, index) => (
                            <div key={index} className='flex gap-3 mb-3 items-start'>
                                <div className='w-7 h-7 rounded-full overflow-hidden shrink-0 mt-0.5'>
                                    <img src={com.author?.profileImage || profile} alt="" className='w-full h-full object-cover' />
                                </div>
                                <div className='text-xs'>
                                    <span className='font-bold mr-2'>{com.author?.userName}</span>
                                    <span className='text-gray-800'>{com.message}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}

export default Post;