const mongoose=require('mongoose');
const dotenv=require('dotenv');
dotenv.config();
const connect=async()=>{


    try {
        
        const response= await mongoose.connect(process.env.MONGODB_URI,{
            dbName:process.env.APP_NAME,
        })
        console.log("mongodb connected successfully");

        return response
        

    } catch (error) {
        console.log(error);
        
        console.log("error in connecting mongodb");
        

    }
    
}


module.exports=connect;