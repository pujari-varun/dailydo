import React from 'react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Sidemenu.css';


const Sidemenu = ({ todolist = [], dailydolist = [],onTaskClick, onAddTask,onSectionClick }) => {

    const [ShowTodo, setShowTodo] = useState(false);
    const [ShowDailydo, setShowDailydo] = useState(false);

    const navigate = useNavigate();

    // const handleTaskClick = (taskId, type) => {
    //     navigate(`/${type}/${taskId}`);
    // };
    return (
        <>

            <div className='sidebar'>

                <div className='Todo'>
                    <div className='items'>
                        <span onClick={() => setShowTodo(!ShowTodo)}>
                            {ShowTodo ? '▼' : '▶'} 
                        </span>
                        <span onClick={()=>{onSectionClick('todo',todolist)}} className='todo-title'>
                            Todo's
                        </span>
                        <button onClick={() =>onAddTask('todo') }>+</button>

                    </div>
                    {ShowTodo && (
                        <ul>
                            {todolist.map((todo) => (
                                <li key={todo._id} onClick={ () => onTaskClick(todo._id, 'todo')}>{todo.name}</li>
                            ))};
                        </ul>
                    )}
                </div>


                <div className='DailyDo'>

                    <div className='items'>
                        <span onClick={() => { setShowDailydo(!ShowDailydo) }}>
                            {ShowDailydo ? '▼' : '▶'} 
                        </span>
                        <span onClick={()=>{onSectionClick('dailydo',dailydolist)}} className='dailydo-title'>
                            DailyDo's
                        </span>
                        <button onClick={() => onAddTask('dailydo')}>+</button>
                    </div>
                    {ShowDailydo && (
                        <ul>
                            {dailydolist.map((dailydo) => (
                                <li key={dailydo._id} onClick={ () => onTaskClick(dailydo._id, 'dailydo')}>{dailydo.name}</li>
                            ))};
                        </ul>
                    )}
                </div>
            </div>
        </>
    )
}

export default Sidemenu;
