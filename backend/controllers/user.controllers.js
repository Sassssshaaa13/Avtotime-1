import uploadOnCloudinary from '../config/cloudinary.js'
import User from '../models/user.model.js'

export const getCurrentUser = async (req, res) => {
    try {
        const userId = req.userId
        const user = await User.findById(userId).populate('posts loops posts.author posts.comments saved saved.author story')
        if (!user) {
            return res.status(400).json({ message: 'Пользователь не найден' })
        }
        return res.status(200).json(user)
    } catch (error) {
        return res.status(500).json({ message: error.message })
    }
}

export const suggestedUsers = async (req, res) => {
    try {
        const users = await User.find({
            _id: { $ne: req.userId }
        }).select("-password")
        return res.status(200).json(users)
    } catch (error) {
        return res.status(500).json({ message: `Получить предлагаемую ошибку пользователя ${error}` })
    }
}

export const editProfile = async (req, res) => {
    try {

        const { name, userName, bio, profession, gender } = req.body
        
        const user = await User.findById(req.userId).select('-password')
        if (!user) {
            return res.status(400).json({ message: 'Пользователь не найден' })
        }

        const sameUserWithUserName = await User.findOne({ userName }).select('-password')

        if (sameUserWithUserName && sameUserWithUserName._id.toString() !== req.userId.toString()) {
            return res.status(400).json({ message: 'Пользователь уже существует' })
        }

        let profileImage;
        if (req.file) {
            profileImage = await uploadOnCloudinary(req.file.path)
        }

        user.name = name
        user.userName = userName
        if(profileImage) {
            user.profileImage = profileImage
        }
        user.bio = bio
        user.profession = profession 
        user.gender = gender

        await user.save()

        return res.status(200).json(user)

    } catch (error) {
        return res.status(500).json({ message: `Ошибка редактирования профиля ${error}` })
    }
}

export const getProfile = async (req, res) => {
    try {
        const userName = req.params.userName;
        const user = await User.findOne({ userName })
            .select('-password')
            .populate([
                { path: 'posts', populate: { path: 'author' } },
                { path: 'followers' },
                { path: 'following' },
                { 
                    path: 'saved', 
                    populate: { path: 'author' } //  ЭТО РАСКРОЕТ АВАТАРКУ И ИМЯ
                }
            ]);
        
        if (!user) return res.status(400).json({ message: 'Пользователь не найден' });
        return res.status(200).json(user);
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
}


export const follow=async (req, res)=>{
    try{
        const currentUserId = req.userId
        const targetUserId = req.params.targetUserId

        if(!targetUserId){
            return res.status(400).json({message: 'Целевой пользователь не найден'})
        }

        if(currentUserId==targetUserId){
        return res.status(400).json({message: 'Ты не можешь подписаться сам на себя '})
        }

        const currentUser=await User.findById(currentUserId)
        const targetUser=await User.findById(targetUserId)

        const isFollowing= currentUser.following.includes(targetUserId)

        if(isFollowing){
            currentUser.following=currentUser.following.filter(id=>id.toString()!=targetUserId)
            targetUser.followers=targetUser.followers.filter(id=>id.toString()!=currentUserId)
            await currentUser.save()
            await targetUser.save()
            return res.status(200).json({
                following: false,
                message: 'Вы отписались'
            })
        }else{
            currentUser.following.push(targetUserId)
            targetUser.followers.push(currentUser)
            await currentUser.save()
            await targetUser.save()
            return res.status(200).json({
                following: true,
                message: 'Вы подписались'
            })
        }

    } catch (error) {
         return res.status(500).json({ message: `Ошибка подписки${error}` })
    }
}