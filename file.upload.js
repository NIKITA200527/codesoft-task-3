// we created a middleware he accept a file not a url.

import multer from 'multer';

const storgconfigretion=multer.diskStorage({
    destination:(req,file,cb)=>{
        cb(null,'public/images/');
    },

    filename:(req,file,cb)=>{
        const name=Date.now()+'-'+file.originalname;
        cb(null,name)
    },

})


export const uploadFile=multer({
    storage:storgconfigretion,
})