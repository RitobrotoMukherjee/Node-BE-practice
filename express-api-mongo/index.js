const ENV = require('./environement');
const app = require('./server/server');

const envConfig = ENV();

if(envConfig.error){
    console.error("Error loading environment variables");
    process.exit(1);
}

app.listen(process.env.PORT, ()=>{
    console.log(`Server is running on port ${process.env.PORT}`);
    console.log(`API is running on http://localhost:${process.env.PORT}/api/v1`);
});
