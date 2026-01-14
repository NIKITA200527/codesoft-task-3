
// import all necusser module
import express from 'express';
import controller from './src/controller/product.Controller.js'
import ejsLayout from 'express-ejs-layouts';
import path from 'path';
import validatedataRequest from './src/middleware/validation.middleware.js';
import {uploadFile} from './src/middleware/file.upload.js';
import usercontrollerclass from './src/controller/user.controller.js';
import { cookie } from 'express-validator';
import session from 'express-session';
import {auth} from './src/middleware/auth.middleware.js';
import cookieParser from 'cookie-parser';
import {SetlastVisit} from './src/middleware/lastVist.midddleware.js'


//here we import all module of expresss in server
const server=express();

// for eja layout set 
server.set('view engine', 'ejs');
server.set(
  'views',
  path.join(path.resolve(), 'src', 'views')
);


// some usefull middleware
server.use(ejsLayout);
server.use(express.urlencoded({ extended: true }));
server.use(
  session({
    secret:'mysecretkey',
    resave:'false',
    saveUninitialized:'true',
    cookie:{secure:false},
  })
)
server.use(cookieParser());
server.use(SetlastVisit);

//here we use all necusser middlewere
server.use(express.static('public'));




// where use all insten of controller 
const productCon= new controller();
const userController=new usercontrollerclass();


//here all request like get and post
server.get("/",auth, productCon.getProductController);
server.get("/add-products",auth,productCon.getnewprdoctfrom);//yha new product ka from show hogaa boss
server.post("/add-products",auth,uploadFile.single('imgurl'),validatedataRequest,productCon.addnewproduct);
server.get("/update-product/:id",auth,productCon.getproductview)//for update button
server.post("/update-product",auth, uploadFile.single('imgurl'),validatedataRequest,productCon.postUpdatepro)// for submitt the from
server.get("/delete-product/:id",auth,productCon.deletepro);//for deleting a product
server.get('/register', userController.getuserregitation);//for registion page get access
server.get('/login', userController.getuserLogin);//reguest for login user
server.post('/register', userController.postuserData);//post registation data at modle
server.post('/login', userController.postUserLogin);//post request for login where each data comparing with array
server.get('/logout',userController.logout)//for logout user form the browser

export default server;