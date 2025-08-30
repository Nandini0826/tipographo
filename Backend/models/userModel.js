import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    name: {
        type: String, required: true
    },
    image: {
        type: Array,
    },
    about: {
        type: String,
    },
    exp: {
        type: String,
    },
    email: {
        type: String, required: true, unique: true
    },
    password: {
        type: String, required: true
    },

    cartData: [{
        productId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "product",
            required: true
        },
        quantity: {
            type: Number,
            default: 1,
            min: 1
        }
    }],
    details: [{
        address: {
          type: String,
          required: true
        },
        contact: {
           type: Number,
          required: true 
        }        
    }]
}, { minimize: false })

const userModel = mongoose.models.user || mongoose.model('user', userSchema);

export default userModel