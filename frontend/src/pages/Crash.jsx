import React from 'react'

const Crash = () => {
    throw new Error("Database password is wrong")
}

export default Crash