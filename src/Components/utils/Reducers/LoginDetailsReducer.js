
const loginDetails = {}

export const LoginDetailsReducer = (state = loginDetails, action) => {
    switch (action.type) {
        case 'SET_LOGIN_DATA':
            return {...state,
                 ...action.payload
                }
        default:
            return state
    }
}