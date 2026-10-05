import { createTeam } from "../../../services/admin/team/team.service.js"


export const handleCreateTeam = async (req, res, next) => {
    try {
        const { name, description, manager } = req.validatedData

        const createTeamRes = await createTeam({ name, description, manager })

        if (createTeamRes?.error) {
            return res.status(400).json({
                message: createTeamRes?.message || "Unable to create team",
                error: true,
                success: false
            })
        }

        return res.status(201).json({
            message: createTeamRes?.message || "Team created Succefully",
            error: true,
            success: false,
            team: createTeamRes?.team
        })
    } catch (error) {
        next(error)
    }
}