// in this file we create our schema (key:type) formate
// lets insert data


const mongoose=require(mongoose);
const colorSchema=new mongoose.schema({
    name:String,
});

const colorModal=mongoose.model('colors',colorSchema);
module.exports=colorModal;