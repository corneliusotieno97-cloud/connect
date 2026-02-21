const express =require("express");
const swaggerui =require("swagger-ui-express");
const swaggerJsdoc =requre("swagger-Jsdoc");

const app= express();
const port=3000;

//sample users
const users = [
    { id:1, name: "john",status:"online",account:"active"},
 {id: 2, name: "Mary",status:"offline",account:"active"},
 {id:3, name: "Alex",status: "offline", account: "banned"},
{id:4, name: "Jane",status: "online",account:"active"}
];
//sample users
const option={
    definition:{
        opepi:"3.0.0",
        info:{
            title:"User Dashbord API",
            version:"1.0.0"
        }
    },
    apis:["./server.js"]
};
const swageerSpec =swaggerJsDoc(options);
/**
 * @swagger
 * /users:
 * get:
 * summery:get all users
 * responses
 * 200:
 * description:list of users
 */
app.get("/users",(req,res)=>{
    });
    /**
     * @swagger
     * /users/stats:
     * get:
     * summary:get user statistics
     * responses
     * 200:
     * description:user stats
     */
    app.get("/user/stats",(req,res)=>{
        const stats= {
            online: users.filter(u=>u.status==="online").length,
            offline:users.filter(u=>u.status==="offline").length,
            active:users.filter(u=>u.account==="active").length,
            banned: users.filter(u=>u.account==="banned").length
        };
        res.Json(stats);
    });
    app.use("/api-docs",swaggerui.serve,swaggerui.setup(swaggerSpec));
    app.listen(port,()=>{
        console.log('server running at http://localhost:${PORT}');
    });
    



