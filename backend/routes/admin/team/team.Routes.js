
import { Router } from "express"
import { handleCreateTeam } from "../../../controllers/admin/team/team.controller.js"
import { createTeamValidationSchema } from "../../../validators/admin/team.validator.js"
import { validate } from "../../../middlewares/validator.js"
import { requirePermission } from "../../../middlewares/checkPermission.js"

const teamRouter = Router()


teamRouter.post("/create", requirePermission("team", "write"), validate(createTeamValidationSchema), handleCreateTeam)


export default teamRouter