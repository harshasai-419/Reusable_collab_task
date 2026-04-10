/* src/App.js */
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { Component } from 'react';
import LoginPage from './components/LoginPage';
import RegisterPage from './components/RegisterPage';
import Dashboard from './components/Dashboard';   // the one that shows graph + TaskList
import Logout from './components/Logout';
import Settings from './components/Settings';
import About from './components/About';
import NotFound from './components/NotFound';
import AI from './components/AI';
import TaskSectionPage from './components/TaskCommon/TaskSectionPage';
import ThemeContextProvider from './context/ThemeContext';
import SelectContext from './context/SelectContext';
import './App.css';

class App extends Component {
  state = {
    status: 'All',
  };

  setStatus = (newStatus) => {
    this.setState({ status: newStatus });
  };

  render() {
    const { status } = this.state;
    return (
      <SelectContext.Provider
        value={{
          status,
          setStatus: this.setStatus,
          toggleTask: this.setStatus,
          select: status,
          selectedTask: status,
        }}
      >
        <BrowserRouter>
          <ThemeContextProvider>
            <Routes>
              <Route exact path="/login" element={<LoginPage />} />
              <Route exact path="/register" element={<RegisterPage />} />
              <Route exact path="/logout" element={<Logout />} />
              <Route exact path="/about" element={<About />} />

              <Route exact path="/" element={<Dashboard />} />
              <Route exact path="/tasks" element={<TaskSectionPage status="All" select="All" />} />
              <Route exact path="/completed" element={<TaskSectionPage status="Completed" select="Completed" />} />
              <Route exact path="/inprogress" element={<TaskSectionPage status="InProgress" select="InProgress" />} />
              <Route exact path="/todo" element={<TaskSectionPage status="ToDo" select="ToDo" />} />
              <Route exact path="/trash" element={<TaskSectionPage status="Trash" select="Trash" />} />
              <Route exact path="/team" element={<TaskSectionPage status="team" select="team" sectionType="team" />} />

              {/* Other static pages */}
              <Route exact path="/settings" element={<Settings />} />
              <Route exact path="/ai" element={<AI />} />

              {/* Fallback 404 */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </ThemeContextProvider>
        </BrowserRouter>
      </SelectContext.Provider>
    );
  }
}

export default App;
