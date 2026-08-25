export const handleError = ({error , req , res , next}) => {
    try {
        console.log(error?.message || "No error message")

        res.status(400).json({
            message : error?.message,
            error : true,
            success : false
        })


    } catch (error) {
        res.status(500).json({
            message : "Internal server error",
            error : true,
            success : false
        })
    }
}