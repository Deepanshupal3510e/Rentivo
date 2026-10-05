import mongoose from "mongoose";

const teamAssignmentHistorySchema = new mongoose.Schema(
    {
        assignedBy: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Admin",
            required: true
        },

        member: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Admin",
            required: true
        },

        previousTeam: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Team",
            default: null
        },

        newTeam: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Team",
            default: null
        },

        action: {
            type: String,
            enum: ["ASSIGNED", "REASSIGNED", "REMOVED"],
            required: true
        }
    },
    {
        timestamps: true
    }
);

const teamAssignmentHistoryModel = mongoose.model(
    "TeamAssignmentHistory",
    teamAssignmentHistorySchema
);

export default teamAssignmentHistoryModel;