import mongoose from "mongoose";


const userSchema = mongoose.Schema({
    name: {
        type: String,
        required: true,
    },
    email: {
        type: String,
        required: true,
        unique: true,
        index: true,
        lowercase: true,
    },
    phone: {
        type: Number,
    },

    isEmailVerified: {
        type: Boolean,
        default: false
    },
    password: {
        type: String,
        select : false
    },
    lastLogin: {
        type: mongoose.Schema.Types.Mixed
    },
    lastLogout: {
        type: mongoose.Schema.Types.Mixed
    },
    profilePic: {
        type: String,
        default: "https://png.pngtree.com/element_our/png/20181206/users-vector-icon-png_260862.jpg"
    },

},{timestamps : true})

const USER = mongoose.model("USER" , userSchema)
export default USER