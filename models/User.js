
//to define the schema we need mongoose
//to hash the password need bcrypt

import mongoose from "mongoose";
import bcrypt from "bcrypt";

//define a userschema

const userSchema = new mongoose.Schema({
    username: {
        type:String,
        required: true,
        unique: true },
    password: {
        type: String,
        required: true,
        minlength: 8 },

    email:{
        type: String,
        required: true,
        unique: true  },

});
// this function (middleware) runs only during the creation of password or updation of password
//function for hashing the password before save
//.pre("save") = mongoose middleware runs before saving a document
//function next = mongoose middleware , it call for the next function after .pre(save)

 userSchema.pre("save", async function (next) {

    //if the user just login not updating the password, will call next function, no hashing

    if( ! this.isModified("password"))
        return next();

    //to make more secure do salting

    const salt = await bcrypt.genSalt(10);
    this.password= await bcrypt.hash(this.password,salt);

    next();
    //now password is hashed with salting
});


// a method to compare the password during login

userSchema.methods.isCorrectPassword = async function(password) {
     return await bcrypt.compare(password, this.password);
}


const User = mongoose.model("User" , userSchema);
export default User;

