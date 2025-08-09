const dailyDomodel=require('../models/dailyDo.js');



//creation of dailydo

const createdailyDo = async (req,res)=>{
    try{
        const {name,startdate}= req.body;

        if(!name){
            return res.status(400).json({error: 'dailyDo task name is required'});
        }

        const existingdailyDo = await dailyDomodel.findOne({ name, user: req.user._id });

        if (existingdailyDo) {
            return res.status(400).json({ error: "DailyDo with the same name already exists" });
        }

        const newTask= new dailyDomodel(
            {
                user:req.user._id,
                name,
                startdate:startdate?new Date(startdate):undefined,
                streakCount:0,
                lastCompletedDate:null,
                notes:[],
            }
        )

        const savedTask=await newTask.save();
        console.log("successfully created a dailyDo!!")
        res.status(201).json(savedTask);
    }catch(err){
        console.error(err);
        res.status(500).json({error: 'Server Error'});
    }
}

//Delete a dailyDo
const deletedailyDo= async (req,res)=>{
    // const {dailyDoID}=req.body;
    // if(!dailyDoID){
    //     return res.status(400).json({error:'No dailyDo found'});
    // }

    try{
        const  taskId= req.params.id;

        const task=await dailyDomodel.findById(taskId);
        if(!task){
            return res.status(400).json({error:'Dodaily not found'});
        }

        if (task.user.toString() !== req.user._id.toString()) {
            return res.status(403).json({ error: 'Unauthorized' });
        }

        // const deleted = await dailyDomodel.deleteOne({ _id: dailyDoID, user: req.user._id });
        // if(deleted.deletedCount === 0){
            // return res.status(401).json({error:'Failed to delete'});
        // }

        await dailyDomodel.findByIdAndDelete(taskId);
        console.log("deleted successfully");
        return res.status(200).json({message:'deleted successfully'});

    }catch(err){
        console.log(err);
        return res.status(500).json({error:'Server Error'});
    }
}

//Get all dailydo's
const getAll=async (req,res)=>{
    const id=req.user._id;
    console.log('User ID in getAll:', id); 
    try{
        const list=await dailyDomodel.find({user:id});
        return res.status(200).json(list);
    }catch(err){
        return res.status(500).json({error:'Server Error'});
    }
}


//Mark dailyDo as done and change streak
const markDailyDoAsDone = async (req, res) => {
    const taskId = req.params.id;
    const userId = req.user._id;
    const { note } = req.body;

    try {
        const task = await dailyDomodel.findOne({_id: taskId, user: userId});
        if (!task) return res.status(404).json({ error: "Task not found" });

        const today = new Date();
        today.setHours(0, 0, 0, 0); // Midnight

        const lastCompleted = task.lastCompletedDate ? new Date(task.lastCompletedDate) : null;
        if (lastCompleted) lastCompleted.setHours(0, 0, 0, 0);

        if (lastCompleted && lastCompleted.getTime() === today.getTime()) {
            return res.status(400).json({ error: "Already marked as done for today" });
        }

        // Check streak logic
        let newStreak = task.streakCount;

        if (!lastCompleted) {
            newStreak = 1;
        } else {
            const yesterday = new Date(today);
            yesterday.setDate(yesterday.getDate() - 1);
            if (lastCompleted.getTime() === yesterday.getTime()) {
                newStreak += 1; // continue streak
            } else {
                newStreak = 1; // reset streak
            }
        }

        // Update task
        task.lastCompletedDate = today;
        task.streakCount = newStreak;

        if (note) {
            task.notes.push({ date: today, content: note });
        }

        await task.save();
        res.status(200).json(task);

    } catch (err) {
        res.status(500).json({ error: "Server Error" });
    }
};

const editdailyDoName=async (req,res)=>{
    try{

        const dailyDoID=req.params.id;
        if (!mongoose.Types.ObjectId.isValid(dailyDoID)) {
            return res.status(400).json({ error: "Invalid ID format" });
        }
        const dailydotask=await dailyDomodel.findOne({_id:dailyDoID});
        if(!dailydotask){return res.status(400).json({error:'Not found'})};
        const {name}=req.body;

        if(!name){
            return res.status(400).json({error:'New name is required'});
        }
        
        const updated=await dailyDomodel.updateOne({_id:dailyDoID},{$set:{name:name}});

        if(updated.modifiedCount === 0)return res.status(400).json({error:'Not changes are Done'});

        return res.status(200).json({message: "dailyDo Name updated successfully"});
    }catch(err){
        return res.status(500).json({error:'Server Error'});
    }
}




module.exports={
    createdailyDo,deletedailyDo,getAll,markDailyDoAsDone,editdailyDoName
}