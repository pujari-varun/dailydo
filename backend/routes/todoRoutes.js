const express=require('express');
const router=express.Router();
const {createTodo,
    deleteTodo,
    getAll,
    updateTodo,
    changeStatus
}=require('../controllers/todoController');
const requireLogin=require('../middleware/requireLogin');


router.post('/create',requireLogin,createTodo);

router.get('/',requireLogin,getAll);

router.put('/update/:id',requireLogin,updateTodo);

router.patch('/changestatus/:id',requireLogin,changeStatus);

router.delete('/delete/:id',requireLogin,deleteTodo);


module.exports=router;
