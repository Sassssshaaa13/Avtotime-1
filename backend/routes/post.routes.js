import express from 'express'
import isAuth from '../middlewars/isAuth.js'
import {upload} from '../middlewars/multer.js'
import { gettAllPost, like, uploadPost, saved , comment} from '../controllers/post.controllers.js'

const postRouter=express.Router()

postRouter.post('/upload', isAuth, upload.single('media'),uploadPost)
postRouter.get('/getAll', isAuth, gettAllPost)
postRouter.get('/like/:postId', isAuth, like)
postRouter.get('/saved/:postId', isAuth, saved)
postRouter.post('/comment/:postId', isAuth, comment)

export default postRouter