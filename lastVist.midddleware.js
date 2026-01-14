// middleware for chack last visited time


export const SetlastVisit=(req,res,next)=>{
    // if we have a cookies so we can change a time for current time
    if(req.cookies.lastVisit){
        res.locals.lastVisit=new Date(
            req.cookies.lastVisit
        ).toLocaleString();
    }else{
        res.cookie('lastVisit',new Date().toISOString(),{
            maxAge:3*24*60*60*1000,
            httpOnly: true,
        })
    }
    next();
    
}

/*


    res.locals.lastVisit = new Date(req.cookies.lastVisit).toLocaleString();
  } else {
    res.locals.lastVisit = null; // First visit
  }

  // ✅ Update cookie with current time
  res.cookie('lastVisit', new Date().toISOString(), {
    maxAge: 3 * 24 * 60 * 60 * 1000, // 3 days
    httpOnly: true,
  });

  next();
};

*/