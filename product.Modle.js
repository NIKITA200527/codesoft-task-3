
// its a modle where we manecha all data.

export default class productModle{

    constructor(id,name,desc,price,imgurl){
        this.id=id,
        this.name=name,
        this.desc=desc,
        this.price=price,
        this.imgurl=imgurl
    }

    static getAll(){
        return products;
    }

    // list me new product add karne ke liye 
    static add(name,desc,price,imgurl){
      const newproduct=new productModle(
        products.length+1,
        name,
        desc,
        price,
        imgurl
      );
       products.push(newproduct);
    }


    // for updation here we are search product item
    static getById(id){
      return products.find((p)=> p.id==id);
    }


    static updatepro(productObj){
      var index = products.findIndex(
      (p) => p.id == productObj.id
    );  
    products[index] = productObj;
    }


    // logic for deleting a product..
    static delete(id){
      var index=products.findIndex(
        (p)=> p.id==id
      )

      products.splice(index,1);
    }
}


var products = [
  new productModle(
    1,
    'Product 1',
    'Description for Product 10',
    19.99,
    'https://m.media-amazon.com/images/I/51-nXsSRfZL._SX328_BO1,204,203,200_.jpg'
  ),
  new productModle(
    2,
    'Product 2',
    'Description for Product 2',
    29.99,
    'https://m.media-amazon.com/images/I/51xwGSNX-EL._SX356_BO1,204,203,200_.jpg'
  ),
  new productModle(
    3,
    'Product 3',
    'Description for Product 3',
    39.99,
    'https://m.media-amazon.com/images/I/31PBdo581fL._SX317_BO1,204,203,200_.jpg'
  ),
];
