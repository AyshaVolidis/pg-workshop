// Add code below to insert user info to your database
const connection = require("../config/connection");

const sql='Insert into users(name,location) values($1,$2) ';
const addUser=({name,location})=>{
    return connection.query(sql,[name,location])
}

module.exports=addUser