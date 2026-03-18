import React, { useRef, useEffect } from 'react';
import { useSelector } from 'react-redux';
import profile from '../assets/profile.png';



function SenderMessage({ message }) {
    const { userData } = useSelector(state => state.user);
    const scroll = useRef(null);

    useEffect(() => {
        if (scroll.current) {
            scroll.current.scrollIntoView({ behavior: 'smooth' });
        }
    }, [message.message, message.image]);

    return (
        <div ref={scroll} className='relative ml-auto mb-3 flex flex-col items-end'>
            <div className='w-fit max-w-full bg-gradient-to-br from-[#9500ff] to-[#ff0095] 
                           rounded-t-2xl rounded-bl-2xl p-2 flex flex-col gap-2'>
                {message.image && (
                    <img 
                        src={message.image} 
                        className='w-[240px] h-[180px] sm:w-[300px] sm:h-[220px] object-cover rounded-xl block' 
                    />
                )}
                {message.message && (
                    <div className='px-2 text-[16px] text-white break-words'>{message.message}</div>
                )}
            </div>
            
            {/* Аватарка справа */}
            <div className='w-[30px] h-[30px] rounded-full border-2 border-black overflow-hidden
                            absolute right-[-38px] bottom-0 bg-gray-800'>
                <img src={userData?.profileImage || profile} className='w-full h-full object-cover' />
            </div>
        </div>
    );
}


export default SenderMessage