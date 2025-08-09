const mongoose=require('mongoose');


const noteSchema=new mongoose.Schema({
    date:{
        type:Date,
        default:Date.now
    },
    content:{
        type:String,
        default:''
    }
})

const dailyDoSchema=new mongoose.Schema({
    user:{
        type : mongoose.Schema.Types.ObjectId,
        ref:'User',
        required:true
    },
    name:{
        type:String,
        required:true
    },
    startdate:{
        type:Date,
        default: Date.now
    },
    streakCount:{
        type:Number,
        default:0
    },
    lastCompletedDate:{
        type:Date
    },
    notes:[noteSchema],
    createdAt:{
        type:Date,
        default:Date.now
    }
});





module.exports=mongoose.model('dailyDo',dailyDoSchema);