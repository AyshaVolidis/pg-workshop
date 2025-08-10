// Add code below to get users info from your database
const connection = require("../config/connection");

const sql='Select * from users';
const getData=()=>{
    return connection.query(sql)
}

module.exports=getData