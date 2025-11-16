const userData = () => {
    return JSON.parse(localStorage.getItem('user'))
}

export {userData}