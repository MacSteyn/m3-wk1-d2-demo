var express = ('express');
var router = express.Router();

router.get('/home', function(req, res){
    res.send ("hello world!");
});
router.post('/home', function(req, res){
    res.send("you just call the method at '/hello'!\n");
});
//express this router yo use in exp-demo3b.js
module.exports = router;
