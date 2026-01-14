// for athention we user have not login then they not got access to lofin diffferent optiion..


export const auth=(req,res,next)=>{
    if(req.session.userEmail){
        next();
    }else{
        res.redirect('/login');
    }
}