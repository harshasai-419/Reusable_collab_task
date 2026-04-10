// src/components/Dashboard/index.js
import './dashboardIndex.css';
import { useState, useEffect, useContext } from 'react';
import DashboardLeftcon from '../DashboardLeftCon';
import DashboardHeader from '../DashboardHeader';
import { GrTasks, GrCompliance } from "react-icons/gr";
import { GiProgression } from "react-icons/gi";
import { LuListTodo } from "react-icons/lu";
import { Navigate } from 'react-router-dom';
import Cookies from 'js-cookie';
import { BounceLoader } from 'react-spinners';
import SelectContext from '../../context/SelectContext';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Legend } from 'recharts';

export default function Dashboard() {
  const [data, setData] = useState([]);
  const [totalTask, setTotalTask] = useState(0);
  const [completed, setCompleted] = useState(0);
  const [inProgress, setInProgress] = useState(0);
  const [toDo, setToDo] = useState(0);
  const [isLoading, setIsLoading] = useState(true);

  const { setStatus } = useContext(SelectContext);

  // ---- data fetching -----------------------------------------------
  useEffect(() => {
    getCount();
    getStatus();
  }, []);

  const getCount = async () => {
    const response = await fetch(`http://localhost:5000/getCount`, {
      headers: { "Content-Type": "application/json" },
      method: "GET"
    });
    const data = await response.json();
    setData(data);
    setIsLoading(false);
  };

  const getStatus = async () => {
    const response = await fetch(`http://localhost:5000/getStatus`, {
      headers: { "Content-Type": "application/json" },
      method: "GET"
    });
    const data = await response.json();
    const { getItem, getItem2 } = data;
    const { totalCount } = getItem2;
    let com = 0, inp = 0, td = 0;
    for (let item of getItem) {
      if (item.status === "InProgress") inp = item.count;
      if (item.status === "Completed") com = item.count;
      if (item.status === "ToDo") td = item.count;
    }
    setTotalTask(totalCount);
    setCompleted(com);
    setInProgress(inp);
    setToDo(td);
    setIsLoading(false);
  };

  // ------------------------------------------------------------------
  if (Cookies.get("jwt_token") === undefined) {
    return <Navigate to="/login" replace />;
  }

  return (
    <div className='dash-total-con'>
      <DashboardHeader />
      <div className='dash-containers'>
        <DashboardLeftcon select="dashboard" toggleTask={setStatus} />

        {isLoading ? (
          <div className='loader-con'>
            <BounceLoader color="#36d7b7" loading={true} size={40} />
          </div>
        ) : (
          <div className='total-dash-right-con'>

            {/* ----- counter cards ----- */}
            <div className='dash-right-con'>
                <div className='dash-card'>
                    <div>
                        <h1 className='dash-card-head'>Total Tasks</h1>
                        <p className='dash-card-para'>{totalTask}</p>
                    </div>
                    <div className='dash-card-icon-con1'>
                        <GrTasks className='dash-card-icon'/>
                    </div>
                </div>

                <div className='dash-card'>
                    <div>
                        <h1 className='dash-card-head'>Completed Tasks</h1>
                        <p className='dash-card-para'>{completed}</p>
                    </div>
                    <div className='dash-card-icon-con2'>
                        <GrCompliance className='dash-card-icon'/>
                    </div>
                </div>

                <div className='dash-card'>
                    <div>
                        <h1 className='dash-card-head'>Task in Progress</h1>
                        <p className='dash-card-para'>{inProgress}</p>
                    </div>
                    <div className='dash-card-icon-con3'>
                        <GiProgression className='dash-card-icon'/>
                        
                    </div>
                </div>

                <div className='dash-card'>
                    <div>
                        <h1 className='dash-card-head'>Todos</h1>
                        <p className='dash-card-para'>{toDo}</p>
                    </div>
                    <div className='dash-card-icon-con4'>
                        <LuListTodo className='dash-card-icon'/>
                    </div>
                </div>
            </div>

             {/* ----- Graph ----- */}
            <div className='dash-graph-con'>
                <h1 className="chart-head">Chart by Priority</h1>
                <ResponsiveContainer width="100%" height={300}>
                    <BarChart
                        data={data}
                        margin={{
                            top: 5,
                            right: 30,
                            left: 20,
                            bottom: 5
                        }}
                    >
                        <XAxis
                            dataKey="priority"
                            tick={{
                                stroke: "gray",
                                strokeWidth: 1,
                            }}
                        />
                        <YAxis
                            tick={{
                                stroke: "gray",
                                strokeWidth: 0,
                            }}
                        />
                        <Legend
                            wrapperStyle={{
                                padding: 20,
                            }}
                        />
                        <Bar 
                            dataKey="number" 
                            name="Number of Tasks" 
                            fill="#1f77b4" 
                            barSize="20%" 
                        />
                    </BarChart>
                </ResponsiveContainer>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
