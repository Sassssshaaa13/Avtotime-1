import uploadOnCloudinary from '../config/cloudinary.js';
import Conversation from '../models/conversation.model.js'; 
import Message from '../models/messages.model.js';

export const sendMessage = async (req, res) => {
    try {
        const senderId = req.userId;
        const receiverId = req.params.receiverId; 
        const { message } = req.body;

        let imageUrl = null;

if (req.file) {
    console.log("Путь к файлу для загрузки:", req.file.path); 
    
    // вызываем функцию и получаем СТРОКУ (URL)
    const uploadedUrl = await uploadOnCloudinary(req.file.path); 
    
    console.log("Результат загрузки в Cloudinary:", uploadedUrl); // Должна быть ссылка
    imageUrl = uploadedUrl; 
}

const newMessage = await Message.create({
    sender: senderId,
    receiver: receiverId,
    message,
    image: imageUrl //  будет либо ссылка, либо null
});

        let conversation = await Conversation.findOne({
            participants: { $all: [senderId, receiverId] }
        });

        if (!conversation) {
            conversation = await Conversation.create({
                participants: [senderId, receiverId],
                messages: [newMessage._id]
            });
        } else {
            conversation.messages.push(newMessage._id);
            await conversation.save();
        }
        return res.status(200).json(newMessage);
    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: `Ошибка отправки: ${error.message}` });
    }
};

export const getAllMessages = async (req, res) => {
    try {
        const senderId = req.userId;
        const receiverId = req.params.receiverId; 

        const conversation = await Conversation.findOne({
            participants: { $all: [senderId, receiverId] }
        }).populate('messages');

        
        return res.status(200).json(conversation ? conversation.messages : []);
    } catch (error) {
        return res.status(500).json({ message: `Ошибка получения: ${error.message}` });
    }
};

export const getPrevUserChats = async (req, res) => {
    try {
        const currentUserId = req.userId;

     
        const conversations = await Conversation.find({
            participants: currentUserId
        }).populate('participants').sort({ updatedAt: -1 });

        const userMap = {}; 
        
        conversations.forEach(conv => {
            conv.participants.forEach(user => { 
                
                if (user._id.toString() !== currentUserId.toString()) {
                    userMap[user._id] = user; 
                }
            });
        });

        const previousUsers = Object.values(userMap);
        return res.status(200).json(previousUsers);

    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: `Ошибка превью: ${error.message}` });
    }
};