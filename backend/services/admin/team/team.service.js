import mongoose from "mongoose"
import adminModel from "../../../models/admin/admin.model.js"
import teamModel from "../../../models/admin/team.model.js"
import teamAssignmentHistoryModel from "../../../models/admin/teamAssignmentHistory.model.js"
import { success } from "zod"

export const assignTeam = async ({ member, team, assignedBy }) => {
    try {

        if (!mongoose.Types.ObjectId.isValid(team)) throw new Error("Invalid Team Id")
        if (!mongoose.Types.ObjectId.isValid(assignedBy)) throw new Error("Invalid Assigner Id")
        if (!mongoose.Types.ObjectId.isValid(member)) throw new Error("Invalid member Id")

        const isTeamExist = await teamModel.findById(team).lean()
        if (!isTeamExist) throw new Error("Team not Exist")

        const isAssigner = await adminModel.findOne({ _id: assignedBy, status: "active" }, {
            role: 1,
        }).lean()

        if (!isAssigner) throw new Error("Assigner not exist or inactive")
        if (isAssigner.role !== "manager") throw new Error("Only managers can assign team to employes")

        const isMemeber = await adminModel.findOne({ _id: member, role: "member" }, { team: 1 }).lean()
        if (!isMemeber) throw new Error("Memeber not available")

        let action = "ASSIGNED"
        if (mongoose.Types.ObjectId.isValid(isMemeber.team)) {

            if (isMemeber.team?.toString() === team.toString()) {
                throw new Error("Member is already assigned to this team")
            }

            action = "REASSIGNED"
        }


        let updatedMember = {}

        const session = await mongoose.startSession()

        try {
            await session.withTransaction(async () => {

                await teamAssignmentHistoryModel.create({
                    assignedBy,
                    member,
                    previousTeam: isMemeber.team,
                    newTeam: team,
                    action
                }, { session })



                updatedMember = await adminModel.findOneAndUpdate({
                    _id: member,
                    role: "member"
                }, { $set: { team } },
                    { session, new: true })
            })

        } finally {
            await session.endSession()
        }



        return { error: false, success: true, message: `Team ${action.toLowerCase()} `, memeber: updatedMember }

    } catch (error) {
        return { error: true, success: false, message: error?.message || "Unable to assing team" }
    }
}


export const createTeam = async ({ name, description, manager}) => {
    try {
        if (!name?.trim()) throw new Error("Team name is required")
        if (!description?.trim()) throw new Error("Description is required")
        if (!mongoose.Types.ObjectId.isValid(manager)) throw new Error("Invalid manager Id")

        const isManager = await adminModel.findOne({ _id: manager, role: "manager" })
        if (!isManager) throw new Error("Only manager can create team")

        const isTeamExist = await teamModel.findOne({ name })
        if (isTeamExist) throw new Error("Team already exist with same name")

        const team = await teamModel.create({
            name,
            description,
            manager,
            createdBy : manager
        })

        if (!team) throw new Error("Unable to crate team")

        return {
            error: false,
            success: true,
            team,
            message: "Team created succesfully"
        }

    } catch (error) {
        return { error: true, success: false, message: error?.message || "Unable to Create team" }
    }
}