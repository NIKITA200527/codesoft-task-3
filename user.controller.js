// for usere controller like login and registion


//import some neccerss module
import usermodle from '../modle/user.Modle.js';
import productModle from '../modle/product.Modle.js';


export default class userinformation{

    // for registation page
    getuserregitation(req,res,next){
        res.render('user.registation.ejs',{errorMessage:null});
    }


    // for login user
     getuserLogin(req,res,next){
        res.render('user.login.ejs',{errorMessage:null});
    }

    //post user registation data.
    postuserData(req,res,next){
        const {name,email,password}=req.body;
        usermodle.add(name,email,password);
        console.log(req.body);
        res.render('user.login.ejs',{errorMessage:null});//after save all data we sift at login page
    }

    //post requist for login wheere we comparing all data with store array
    postUserLogin(req,res,next){
        const{email,password}=req.body;

        const user=usermodle.isValid(email,password);
        if (!user) {
            return res.render('user.login.ejs', {
                errorMessage: 'Galat email ya password hai, please Enter again'
            });
        }else{
            req.session.userEmail=email;
            var products=productModle.getAll();

            res.render('index',{products,errorMessage:null,userEmail:req.session.userEmail});
        }

    }


    //logout user at app
    logout(req,res,next){
        // on logout,destroy  the user information
        req.session.destroy((err)=>{
            if(err){
                console.log(err,"some errore bro")
            }else{
                res.redirect('/login')
            }
        })
    }


}






