import {Component} from 'react'
import './settingsIndex.css'
import '../Dashboard/dashboardIndex.css'
import DashboardLeftcon from '../DashboardLeftCon'
import DashboardHeader from '../DashboardHeader' 
import {Navigate} from 'react-router-dom'
import Cookies from 'js-cookie'
import SelectContext from '../../context/SelectContext'

class Settings extends Component{
    
    render(){
        if(Cookies.get("jwt_token")===undefined){
            return <Navigate to="/login" replace/>
        }
        return(
            <div className='dash-total-con'> 
                <DashboardHeader/> 
                <div className='dash-containers'>
                    <SelectContext.Consumer>
                        {value => (
                            <DashboardLeftcon
                                select="settings"
                                toggleTask={value.toggleTask || value.setStatus}
                            />
                        )}
                    </SelectContext.Consumer>
                    <div className='total-settings-right-con'>
                        <h1>Settings page is under progress</h1>
                    </div>
                </div>
            </div>
        )
    }
}

export default Settings
