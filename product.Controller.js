// its a controller its main work is :- to a pipe line wher all data on modle is passing at server to dispaly where.

//import some necusser moidule
import productModle from '../modle/product.Modle.js'


export default class controller{
  getProductController(req,res,next){
    var products=productModle.getAll();

    res.render('index',{products, userEmail:req.session.userEmail});
  }


  getnewprdoctfrom(req,res,next){
    res.render('new-product', {
      errorMessage: null,userEmail:req.session.userEmail
    });
  }

  addnewproduct(req,res,next){

    const{name,desc,price}=req.body;
    const imgurl= 'images/' + req.file.filename;
    productModle.add(name,desc,price,imgurl);
    var products=productModle.getAll();
    res.render('index',{products,errorMessage:null,userEmail:req.session.userEmail})
  }

  //for update a item where we try to put all last details 
  
  getproductview(req,res,next){
    const id=req.params.id;
    const profound=productModle.getById(id);

   if(profound){
    res.render('update-product',{
      product:profound,
      errorMessage:null,userEmail:req.session.userEmail
    });
   }else{
    res.status(401).send('product not founded')
   }
  }

  // post update product okay.
  postUpdatepro(req,res,next){
    //productModle.updatepro(req.body);
    //var products = productModle.getAll();
   //res.render('index',{products});

   const { id, name, desc, price, oldImage } = req.body;
  let imgurl;

  if (req.file) {
    // Agar nayi image di gayi hai
    imgurl = 'images/' + req.file.filename;
  } else {
    // Agar image nahi di gayi, to purani wali rakh lo
    imgurl = oldImage;
  }

  productModle.updatepro({ id, name, desc, price, imgurl });

  var products = productModle.getAll();
  res.render('index', { products,userEmail:req.session.userEmail });
  }


  // for for deleting any item
  deletepro(req,res,next){
    const id=req.params.id;
    const productFound=productModle.getById(id);

    if(!productFound){
      return res
      .status(401)
      .send('product not found');
    }else{
      productModle.delete(id);

      var products=productModle.getAll();
      res.render('index',{products,userEmail:req.session.userEmail}) ;

    }
  }

  

}
