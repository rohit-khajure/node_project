const express =require('express');
const app =express();
const path =require('path');

app.use(express.static(path.join(__dirname,"public")));


 app.get('/',function(req,res) {
    
    res.render("home.ejs")
 })

app.get('/about', function(req,res) {
    res.render("About.ejs");
});

app.get('/services',function(req,res) {
    
    res.render("services.ejs")
})

app.get('/contact',function(req,res) {
    
    res.render("contact.ejs")
})

app.get('/login',function(req,res) {
    
    res.render("login.ejs");
})

app.listen(3000,function() {
    console.log("server srate");
})

