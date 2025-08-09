const express = require('express');
const router = express.Router();
const requireLogin = require('../middleware/requireLogin');
const { 
    createdailyDo,
    deletedailyDo,
    getAll,
    markDailyDoAsDone,
    editdailyDoName 
} = require('../controllers/dailyDoController');


router.post('/create',requireLogin,createdailyDo);
router.delete('/delete/:id',requireLogin,deletedailyDo);
router.get('/getall',requireLogin,getAll);
router.post('/markdone/:id', requireLogin, markDailyDoAsDone);
router.put('/editname/:id',requireLogin,editdailyDoName);


module.exports=router;