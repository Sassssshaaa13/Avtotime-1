import React, { useRef, useState, useEffect } from 'react';
import { MdOutlineKeyboardBackspace } from "react-icons/md";
import { LuImage } from "react-icons/lu";
import { IoMdSend } from "react-icons/io";
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

import SenderMessage from '../components/SenderMessage';
import ReceiverMessage from '../components/ReceiverMessage';
import profile from '../assets/profile.png';
import { serverURL } from '../App';
import { setMessages } from '../redux/messageSlice';

function MessagesArea() {
    const { selectedUser, messages } = useSelector(state => state.message);
    const { userData } = useSelector(state => state.user);

    const dispatch = useDispatch();
    const navigate = useNavigate();

    const [input, setInput] = useState('');
    const [frontendImage, setFrontendImage] = useState(null);
    const [backendImage, setBackendImage] = useState(null);

    const imageInput = useRef();
    const scrollContainerRef = useRef();

    const scrollToBottom = () => {
        if (scrollContainerRef.current) {
            const container = scrollContainerRef.current;
            container.scrollTo({
                top: container.scrollHeight,
                behavior: messages?.length <= 1 ? "auto" : "smooth" 
            });
        }
    };

    useEffect(() => {
        const timer = setTimeout(() => {
            scrollToBottom();
        }, 100);
        return () => clearTimeout(timer);
    }, [messages]);

    const handleImage = (e) => {
        const file = e.target.files[0];
        if (!file) return;
        setBackendImage(file);
        setFrontendImage(URL.createObjectURL(file));
    };

    const handleSendMessage = async (e) => {
        e.preventDefault();
        if (!input && !backendImage) return;

        try {
            const formData = new FormData();
            formData.append('message', input);
            if (backendImage) {
                formData.append('image', backendImage);
            }

            const result = await axios.post(
                `${serverURL}/api/message/send/${selectedUser?._id}`,
                formData,
                {
                    withCredentials: true,
                    headers: { 'Content-Type': 'multipart/form-data' }
                }
            );
            
            dispatch(setMessages([...messages, result.data]));
            setInput('');
            setFrontendImage(null);
            setBackendImage(null);
            imageInput.current.value = null;
        } catch (error) {
            console.log(error);
        }
    };

    const getAllMessages = async () => {
        try {
            const result = await axios.get(
                `${serverURL}/api/message/getAll/${selectedUser?._id}`,
                { withCredentials: true }
            );
            dispatch(setMessages(result.data));
        } catch (error) {
            console.log(error);
        }
    };

    useEffect(() => {
        if (selectedUser?._id) {
            getAllMessages();
        }
    }, [selectedUser]);

    return (
        <div className="w-full h-screen bg-black relative flex flex-col overflow-hidden">
            {/* HEADER */}
            <div className="flex-none w-full flex items-center gap-4 px-5 h-[80px] bg-black border-b border-gray-900">
                <MdOutlineKeyboardBackspace
                    className="text-white w-6 h-6 cursor-pointer"
                    onClick={() => navigate('/')}
                />
                <div className="w-10 h-10 rounded-full overflow-hidden cursor-pointer">
                    <img
                        src={selectedUser?.profileImage || profile}
                        alt=""
                        className="w-full h-full object-cover"
                    />
                </div>
                <div className="text-white">
                    <div className="text-lg font-semibold">{selectedUser?.userName}</div>
                    <div className="text-sm text-gray-400">{selectedUser?.name}</div>
                </div>
            </div>

            {/* MESSAGES CONTAINER */}
            <div 
                ref={scrollContainerRef}
    className="flex-grow w-full px-14 sm:px-[90px] overflow-y-auto flex flex-col gap-6 bg-black py-5"
            >
                {messages && messages.map((mess) =>
                    mess.sender === userData?._id ? (
                        <SenderMessage key={mess._id} message={mess} />
                    ) : (
                        <ReceiverMessage key={mess._id} message={mess} />
                    )
                )}
                <div className="min-h-[20px] w-full"></div>
            </div>

            {/* INPUT AREA */}
            <div className="flex-none w-full h-[100px] bg-black flex justify-center items-center p-4">
                <form
                    onSubmit={handleSendMessage}
                    className="w-full max-w-[800px] h-[60px] rounded-full bg-[#1a1a1a] border border-gray-800 flex items-center gap-3 px-5 relative"
                >
                    {frontendImage && (
                        <div className="absolute -top-[120px] right-4 w-[100px] h-[100px] rounded-xl overflow-hidden border-2 border-purple-600">
                            <img src={frontendImage} alt="" className="w-full h-full object-cover" />
                        </div>
                    )}
                    <input type="file" hidden accept="image/*" ref={imageInput} onChange={handleImage} />
                    <input
                        type="text"
                        placeholder="Сообщение"
                        className="w-full h-full bg-transparent outline-none text-white text-lg px-2"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                    />
                    <LuImage
                        className="w-7 h-7 text-white cursor-pointer hover:text-purple-500"
                        onClick={() => imageInput.current.click()}
                    />
                    {(input || frontendImage) && (
                        <button type="submit" className="w-[45px] h-[45px] rounded-full bg-gradient-to-br from-[#9500ff] to-[#ff0095] flex items-center justify-center shrink-0">
                            <IoMdSend className="text-white w-5 h-5" />
                        </button>
                    )}
                </form>
            </div>
        </div>
    );
}

export default MessagesArea;