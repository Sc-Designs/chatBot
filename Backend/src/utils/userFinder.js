import userModel from "../models/user.model.js";

const userFinder = async (email, lean=false)=>{
    if(lean){
        return await userModel.findOne({email}).lean();
    }
    return await userModel.findOne({email});
}

export default userFinder;