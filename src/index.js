const express=require('express');
//const bodyParser=require('body-parser');
const ServerConfig=require('./config/serverConfig');
const  connectDB=require('./config/dbConfig');
const app=express();

app.use(express.json());
app.use(express.urlencoded({extended:true}));

app.post('/ping',(req,res)=>{
   console.log(req.body);
   return res.json({message:"pong"})
});

app.listen(ServerConfig.PORT,async()=>{
    await connectDB();
    console.log(`Server is running on ${ServerConfig.PORT}...!!`);
    
});
//sanjanabilgoji
//o1i5mHCGmpHoZ1QX