import mongoose from "mongoose";

const mongodb_uri = process.env.MONGODB_URI;
const options = { dbName : process.env.DB_NAME};

export async function connectDB(){
    try{
        await mongoose.connect(mongodb_uri , options);
        console.log("연결됨요");
    } catch (error){
        console.log("에러남 : " , error);
        process.exit(1);
    }
    

}

