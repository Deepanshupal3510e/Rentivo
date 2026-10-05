import mongoose from "mongoose";



const permissionSchema = mongoose.Schema({
    name: {
        type: String,
        required: true,
        unique: true
    },
    values: {
        type: [String],
        default: []
    },
    createdBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Admin"
    }
})


const permissionModel = mongoose.model("permissionModel", permissionSchema)


export default permissionModel