import React, { useState } from 'react'
import ForgotPass from '../components/ForgotPass'
import ResetPass from '../components/ResetPass'

const ForgotPassword = () => {

    const [step, setStep] = useState(0)
    const [email , setEmail] = useState("")

    return (
        <div>
            {
                step == 0 ?
                    <ForgotPass setStep={setStep} email={email} setEmail={setEmail} /> :
                    <ResetPass setStep={setStep} email={email} setEmail={setEmail} />
            }
        </div>
    )
}

export default ForgotPassword
