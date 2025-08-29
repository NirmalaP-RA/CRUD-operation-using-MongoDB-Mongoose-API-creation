// we add here color.routes file

// mongoose intro:
// mongodb  is schema-less by default, but mongoose allows you to:
// define schemas with field types and constraints
// perform  crud operation easily
// add custom methods and middleware
// validate data beforee saving
// work with relations(refs/populate)


// key-features:
// schema:define structuree of document
// model-create and interact with collections
// validation-built-in and custom validation rules
// middleware-pre/post hooks for lifecycle events(save,remove)
// population-rference documnts in other collections(simmilar to JOIN)


// difference b/w mongoos and mongodb:


// we add here color.routes file
// mongoose is mongodb framework make your code more systematically(70% same)
// we create schema using mongoose mongo db not provide this facilities
// mongoose provide model option for single time change access show in each api
// we define model name not collection namee like we did in mongodb
// populate work to execute relation created through refs  and give reference
// like menu list reference flow category->mens/womens->wear etc.


// install package of mongoose via:npm i mongoose
// we create schema via keyname ,schema is mongoose inbuilt function

// for every project you have to install three packages:
// express,mongodb,mongoose check it in package.json file
// then do connectivity work of database got to browser and search npm mongoose
// const mongoose = require('mongoose');
// mongoose.connect('mongodb://127.0.0.1:27017/test')
//   .then(() => console.log('Connected!'));

// copy this code and paste it to index.js file in callback function of srver.listen wheere you assign port number datbase will be connected
// before that do basic things like server creation using express and assign port number

const express=require('express');
const mongoose=require('mongoose');
const server =express();

server.listen(2000,()=>{
mongoose.connect('mongodb://127.0.0.1:27017/test') //url of database
  .then(() => console.log('Connected!'))
  .catch((error)=>{
    console.log('database conneectivity error');
  });
})
