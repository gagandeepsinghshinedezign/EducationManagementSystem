const { statusCode } = require("../../../constants/statusCode");
const { comparePassword, generateHashPassword } = require("../../../helper/bcrypt");

const { UserModel, UserTokenModal, RoleModel } = require("../../../databaseModels");
const { Activity } = require("../../../constants/enum");

const {randomStringGenerator} = require("../../../helper/common");
const { otpTypes } = require("../../../constants/enum");
const { sendEmailVerificationOtp } = require("../../../helper/emailService");


module.exports = {
    /**
     * @description login
     */

    login: async (req, res) => {
        try {
            let { email, password } = req.body;
            if (!email || !password) {
                return res
                    .status(statusCode.BAD_REQUEST)
                    .send({ message: "Email and password are required." })
            }

            const userExist = await UserModel.findOne({ email: email.toLowerCase() });
            if (!userExist) {
                return res
                    .status(statusCode.BAD_REQUEST)
                    .send({ message: "Invalid user." })
            }

            const { password: _p, ...user } = userExist.toObject();

            const isPasswordMatch = await comparePassword(password, _p);

            if (!isPasswordMatch) {
                return res
                    .status(statusCode.BAD_REQUEST)
                    .send({ message: "Invalid credentials." })
            }

            const token = await generateToken(user);

            user.token = token;

            return res
                .status(statusCode.OK)
                .send({ message: "Login successful.", data: user })
        }
        catch (error) {
            console.log("Error in login")
            return res
                .status(statusCode.BAD_REQUEST)
                .send({ message: error?.message || "Something Wrong." })
        }
    },

    /**
     * @description signup user
     * 
     */

    signup: async (req, res) => {
        try {

            console.log("req.body-->", req.body);


            let { firstName, lastName, email, password, role } = req.body;

            if (!firstName || !email || !password || !role) {
                return res
                    .status(statusCode.BAD_REQUEST)
                    .send({ message: "firstName,email,password and role are required." })
            }

            email = email.toLowerCase();

            const userExist = await UserModel.findOne({ email: email });

            if (userExist) {
                return res
                    .status(statusCode.BAD_REQUEST)
                    .send({ message: "user with this email already exists." })
            }
            // const userRoleId = await RoleModel.findOne({ name: RoleModel.User.name }, { _id: 1 });

            // if (!userRoleId) {
            //     return res
            //         .status(statusCode.BAD_REQUEST)
            //         .send({ message: "User role not found." })
            // }


            const hashPassword = await generateHashPassword(password);

            let userObj = {
                firstName,
                lastName,
                email,
                password: hashPassword,
                role: role,
                lastActivity: Activity.SIGN_UP
            }

            const user = await UserModel.create(userObj);

            const token = randomStringGenerator(4,true);

            await UserTokenModal.create({
                userId: user._id,
                token: token,
                tokenType: otpTypes.SignUp
            })

            await sendEmailVerificationOtp(email, token, firstName, "emailVerificationOtp", user._id, otpTypes.SignUp);

            return res
                .status(statusCode.OK)
                .send({ message: "Signup successful. Please verify your email." })



        } catch (error) {
            console.log("error-->", error);

        }
    }
}