import userModel from "../models/user.model.js";

const userCreateServices = async (name, email, password) => {
    const user = await userModel.create({
        name,
        email,
        password: await userModel.hashPassword(password)
    })
    return user;
}

export default userCreateServices;