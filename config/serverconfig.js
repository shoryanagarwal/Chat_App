const dotenv=require('dotenv');
dotenv.config();

const Port=process.env.PORT || 3000;
const MONGODB_URI=process.env.MONGODB_URI;
const APP_NAME=process.env.APP_NAME;


const response={
    Port,
    MONGODB_URI,
    APP_NAME
}

module.exports=response;

