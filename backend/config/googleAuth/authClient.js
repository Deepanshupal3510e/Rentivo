import { OAuth2Client } from "google-auth-library";


const authClient = new OAuth2Client(process.env.GOOGLE_CLIENT_ID)


export default authClient