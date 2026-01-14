// modle for user mtain its recored


export default class UserModle{

    constructor(id,name,email,password){
        this.id=id;
        this.name=name;
        this.email=email;
        this.password=password;
    }


    // add data for reginstaion page
    static add(name,email,password){

        const newUser=new UserModle(users.length+1,name,email,password);
        users.push(newUser);
    }

    //chack  all data 
    static isValid(email, password) {
    return users.find((u) => u.email === email && u.password === password) || null;
}
}

var users=[];