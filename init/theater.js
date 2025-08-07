const mongoose = require("mongoose");
const initData = require("./theaterdata.js");
const Theater = require("../models/theater.js");
const MONGO_URL = "mongodb://127.0.0.1:27017/theaters";
main()
.then(() =>{
    console.log("connected to db");
})
.catch((err) =>{
    console.log(err);
});
async function main(){
    await mongoose.connect(MONGO_URL);
}

const initDB = async () => {
    await Theater.deleteMany({});
    await Theater.insertMany(initData.theaterdata);
    console.log("data was initialised successfully");
};
initDB();

