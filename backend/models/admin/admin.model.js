import mongoose from "mongoose";

const adminSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true
        },

        email: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            trim: true
        },

        phone: {
            type: String,
            unique: true,
            required: true
        },

        password: {
            type: String,
            required: true,
            select: false
        },

        accountType: {
            type: String,
            enum: ["super_admin", "admin"],
            default: "admin"
        },

        team: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Team",
            default: null
        },

        teamId: {
            type: String
        },

        role: {
            type: String,
            enum: ["manager", "member"],
            default: "member"
        },

        permissions: {
            type: {},
        },

        status: {
            type: String,
            enum: ["active", "inactive", "suspended"],
            default: "active"
        },

        lastLoginAt: {
            type: Date,
            default: null
        },

        createdBy: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Person",
            default: null
        }
    },
    {
        timestamps: true
    }
);

export default mongoose.model("Admin", adminSchema);

// permission : {
//     admin : {
//         read : true,
//         write : false,
//         changePermission : false,
//         changeTeam : false,
//         changeStatus : false
//     }
// }