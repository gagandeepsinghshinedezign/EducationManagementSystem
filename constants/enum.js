const Activity = {
    SIGN_UP: "SIGN_UP",
    LOGIN: "LOGIN",
    OTP_VERIFY: "OTP_VERIFY",
}

const otpTypes = {
    SignUp: "SignUp",
    SignIn: "SignIn",
    ResetPassword: "ResetPassword",
    VerifyEmail: "VerifyEmail",
    VerifyPhone: "VerifyPhone",
    ChangeEmail: "ChangeEmail",
    ChangePhone: "ChangePhone",
    TwoFactorAuth: "TwoFactorAuth",
    DeleteAccount: "DeleteAccount",
}

module.exports = {
    Activity  ,
    otpTypes  
}