import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from "../axiosConfig";
// import User from '../../../backend/models/User';
import Sidemenu from '../components/Sidemenu';
import Profile from '../components/Profile';
import './Dashboard.css';

function Dashboard() {
  const [profile, setProfile] = useState(false);
  const navigate = useNavigate();
  const [showTask,setshowTask]=useState(false);
  const [SectionTask,setSectionTask]=useState([]);
  const [SectionType,setSectionType]=useState("");

  // const todotasks=[{_id:1,name:"read-Os"}];
  // const dailydotasks=[{_id:1,name:"practice-aptitude"},{_id:2,name:"leetcode"},{_id:3,name:"Practice Speaking"}];

  const [todoTasks,setTodoTasks]=useState([]);
  const [dailyDoTasks,setDailyDoTasks]=useState([]);

  useEffect(()=>{
    const token=localStorage.getItem('token');
    
    axios.get("/todo/").then(response=>{
      setTodoTasks(response.data);
    }).catch(error=>{
      console.error("Error fetching Todo tasks:", error);
      setTodoTasks([]);
    });

    axios.get("/dailydo/getall").then(response=>{
      setDailyDoTasks(response.data);
    }).catch(error=>{
      console.error("Error fetching DailyDo tasks:", error);
      setDailyDoTasks([]);
    });
  },[]);





  const handleTaskClick= ()=>{

  }
  const handleAddTask=()=>{

  }
  const handleSectionClick= (type,sectiontasks)=>{
    console.log(type);
    console.log(sectiontasks);
    console.log(showTask);
    setshowTask(!showTask);
    setSectionType(type);
    setSectionTask(sectiontasks);

  }

  //     useEffect(() => {
  //     const token = localStorage.getItem('token');
  //     if (!token) {
  //       navigate('/'); 
  //     }
  //   }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/');
  }
  return (


    <div className='board'>

      <div className='menu'>
        <div className='profile-section'>
          <span className='profile-section1'>

            <img src="" alt="image" />
            <p>{JSON.parse(localStorage.getItem('user')).name}</p>
          </span>

        </div>
        <hr />
        <Sidemenu 
          todolist={todoTasks}
          dailydolist={dailyDoTasks}
          onTaskClick={handleTaskClick}
          onAddTask={handleAddTask}
          onSectionClick={handleSectionClick}
        />
        <hr />
        <button className='logoutbtn' type='submit' onClick={handleLogout}>Logout</button>
      </div>

      <div className='panel'>

        <h1>HI {JSON.parse(localStorage.getItem('user')).name}</h1>
        <h1>Welcome to DailyDo Dashboard</h1>
        <p>You're logged in! Start adding your daily tasks here.</p>
        <hr />
        <div className='container'> 
            {showTask && (
              <div>
                <h2>Your {SectionType}'s </h2>
                <ul>{
                  SectionTask.map((task)=>(
                    <li key={task._id}> {task.name} </li>
                  ))
                  }
                </ul>
              </div>
            )};

        </div>
      </div>

    </div>
  );
}


export default Dashboard