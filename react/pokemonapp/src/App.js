import React, { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route} from 'react-router-dom';
import dataSource from './dataSource.js';
// import Card from './TeamCard.js'
import './App.css';
import SearchTeams from "./SearchTeams.js";
import NavBar from "./NavBar.js";
import EditTeam from "./EditTeam.js";
import OneTeam from "./OneTeam.js";


const App = () => {
    const [teamList, setTeamList] = useState([]);
    const [searchPhrase, setSearchPhrase] = useState('');
    const [currentlySelectedTeamId, setCurrentlySelectedTeamId] = useState(0);
    let refresh = false;

    useEffect(() => {
        loadTeams();
    }, [refresh]);

    const loadTeams = async () => {
        let response = await dataSource.get('/teams');
        setTeamList(response.data);
    };

    const updateSearchResults = (phrase) => {
        setSearchPhrase(phrase);
    };

    const updateSingleTeam = (id, navigate, uri) => {
        var indexNumber = 0;
        for (var i = 0; i < teamList.length; i++) {
            if (teamList[i].id === id) indexNumber = i;
        }
        setCurrentlySelectedTeamId(indexNumber);
        let path = uri + indexNumber;
        navigate(path);
    };

    const renderedTeamList = teamList.filter((team) => {
        if (team.name.toLowerCase().includes(searchPhrase.toLowerCase()) || searchPhrase === '')
            return true;
        return false;
    });

    const onEditTeam = (navigate) => {
        loadTeams();
        navigate('/');
    };

    const onDeleteTeam = async (id) => {
        try {
            // console.log("Deleting ID: ", id);
            await dataSource.delete(`/teams/${id}`);

            setTeamList(prev => prev.filter(team => team.id !== id));
        } catch (err) {
            console.log("Delete failed: ", err);
        }
    }
    
    return(
        <BrowserRouter>
        <NavBar />
            <Routes>
                <Route 
                    exact
                    path='/'
                    element={
                        <SearchTeams 
                            updateSearchResults={updateSearchResults}
                            teamList={renderedTeamList}
                            updateSingleTeam={updateSingleTeam}
                            onDeleteTeam={onDeleteTeam}
                        />
                    }
                />
                <Route 
                    exact
                    path='/new'
                    element={
                        <EditTeam onEditTeam={onEditTeam}/>
                    }
                />
                <Route exact path='/show/:teamId' element={ <OneTeam team={teamList[currentlySelectedTeamId]} />}/>
                <Route exact path='/edit/:teamId' element={ <EditTeam onEditTeam={onEditTeam} team={teamList[currentlySelectedTeamId]}/>}/>
            </Routes>
        </BrowserRouter>
    );
};

export default App;