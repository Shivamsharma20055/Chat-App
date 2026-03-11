import mongoose from 'mongoose';

const  connectDb=async()=>{
    try{
        await mongoose.connect(`${process.env.MONGODB_URI}/${process.env.DB_NAME}`)
        console.log("database is successfully connected");
    }
    catch(err){
        console.log("error while connecting database",err);
    }
}
export default connectDb;
