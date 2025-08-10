// Add code below to connect to your database
const { Pool }= require('pg');

require('env2')('./config.env');
const params = new URL(process.env.DB_URL);

const options = {
  host: params.hostname,
  port: params.port,
  database: params.pathname.split('/')[1],
  user: params.username,
  password: params.password,
};


module.exports= new Pool(options);