
// for validate data from user!....

import { render } from 'ejs';
import {body,validationResult,} from 'express-validator';

const validatedataRequest=async(req,res,next)=>{

    console.log(req.body);

    //setup reules for validate date from user....

    const rules=[
        body('name').notEmpty().withMessage('name is Requied... so Please Enter valide Name..'),
        body('price').isFloat({gt:0}).withMessage('Please Enter a Postive Number... '),
        body('imgurl').optional({ checkFalsy: true }).isURL().withMessage('If provided, image URL must be valid (https://...)'),
    ];

    // run all rules for validation....
    await Promise.all(
        rules.map((rule)=>rule.run(req))
    );



      //validarter
    var validationErrors=validationResult(req);
    console.log(validationErrors); //if its given any type of errore its show there..

    //
    if(!validationErrors.isEmpty()){
        return res.render('new-product', {
      errorMessage: validationErrors.array()[0].msg,
      // pass back fields to re-populate form
      oldInput: {
        name: req.body.name ?? '',
        desc: req.body.desc ?? '',
        price: req.body.price ?? '',
        imgurl: req.body.imgurl ?? '',
      },
    });
    }

    next();
}

export default validatedataRequest;


/*
<div class="alert alert-danger" role="alert">
  A simple danger alert—check it out!
</div>
*/
