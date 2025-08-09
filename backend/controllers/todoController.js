const TodoModel=require('../models/Todo');


const createTodo=async (req,res)=>{
    
    try{
        const {name}=req.body;
        const userid=req.user._id;

        if (!name) return res.status(400).json({ error: 'Name is required' });

        const task=new TodoModel({

            user:userid,
            name,
            isCompleted:false
            }
        );

        const savedtask=await task.save();
        console.log('Todo created Successfully');
        res.status(200).json({message:'Todo created Successfully',todo:savedtask});
        
    }catch(err){
        return res.status(500).json({error:'Server Error'});
    }
}

const getAll=async (req,res)=>{
    try{
        const userid=req.user._id;
        console.log('User ID in getAll:', userid); 
        const list=await TodoModel.find({user:userid});
        return res.status(200).json(list);
    }
    catch(err){
        return res.status(500).json({error:'Server error'});
    }
}
const updateTodo=async (req,res)=>{
    try{
        const id=req.params.id;
        const {name}=req.body;
        if (!name) return res.status(400).json({ error: 'Name is required' });
        const task=await TodoModel.findOneAndUpdate({_id:id},{name:name},{new:true});
        return res.status(200).json({message:'updated'})

    }catch(err){
        return res.status(500).json({error:'Server Error'});
    }
}
const changeStatus=async (req,res)=>{
    try{
        const id=req.params.id;
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({ error: "Invalid ID format" });
        }
        const task = await TodoModel.findById(id);
        if (!task) return res.status(404).json({ error: 'Task not found' });

        task.isCompleted = !task.isCompleted;
        await task.save(); 
        // const task=await TodoModel.findOneAndUpdate({_id:id},{isCompleted:!isCompleted});
        return res.status(200).json({message:'Changed Status',task});
    }catch(err){
        return res.status(500).json({error:'Server Error'});
    }
}

const deleteTodo=async (req,res)=>{
    try{
        const id=req.params.id;
        const task=await TodoModel.findOneAndDelete({_id:id});
        if (!task) return res.status(404).json({ error: 'Task not found' });
        return res.status(200).json({message:'Deleted task'});
    }catch(err){
        return res.status(500).json({error:'Server Error'});
    }
}

module.exports={createTodo,getAll,updateTodo,changeStatus,deleteTodo};