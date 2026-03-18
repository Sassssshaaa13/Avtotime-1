import React, { useRef, useEffect } from 'react';
import { useSelector } from 'react-redux';
import profile from '../assets/profile.png';



function ReceiverMessage({ message }) {
    const { selectedUser } = useSelector(state => state.message);
    const scroll = useRef(null);

    useEffect(() => {
        if (scroll.current) {
            scroll.current.scrollIntoView({ behavior: 'smooth' });
        }
    }, [message]);

    return (
        <div ref={scroll} className='relative mr-auto mb-3 flex flex-col items-start'>
            <div className='w-fit max-w-full bg-[#1a1f1f] border border-gray-800
                           rounded-t-2xl rounded-br-2xl p-2 flex flex-col gap-2'>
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

            {/* Аватарка слева */}
            <div className='w-[30px] h-[30px] rounded-full border-2 border-black overflow-hidden
                            absolute left-[-38px] bottom-0 bg-gray-800'>
                <img src={selectedUser?.profileImage || profile} className='w-full h-full object-cover' />
            </div>
        </div>
    );
}

export default ReceiverMessage