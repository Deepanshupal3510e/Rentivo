import React from 'react'

const UserProfile = ({ user }) => {
    return (
        <div>
            {
                user?.profilePic ? <img className='h-10 w-10 cursor-pointer rounded-full content-center' src={user?.profilePic} /> : <div className='bg-accent text-primary  h-10 w-10 flex justify-center items-center cursor-pointer rounded-full text-xl font-semibold' > {user?.name[0]?.toUpperCase()} </div>
            }
        </div>
    )
}

export default UserProfile
