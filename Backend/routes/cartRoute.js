import express from 'express'
import { addToCart, getUserCart, updateCart, removeItem } from '../controllers/cartController.js'
import authUser from '../middleware/auth.js'

const cartRoute = express.Router()

cartRoute.get('/get',authUser, getUserCart)
cartRoute.post('/add',authUser, addToCart)
cartRoute.post('/update',authUser, updateCart)
cartRoute.post('/remove',authUser, removeItem)

export default cartRoute