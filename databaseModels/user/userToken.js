const {mongoose,Schema} = require('mongoose');
const { otpTypes } = require('../../constants/enum');

const UserTokenSchema=new Schema({
    userId:{type:mongoose.Schema.Types.String,ref:"User",required:true},
    token:{type:String,required:true},
    tokenType:{type:String,enum:[...Object.values(otpTypes)],required:true}
},{timestamps:true})

const UserTokenModal=mongoose.model('UserToken',UserTokenSchema);
module.exports=UserTokenModal;