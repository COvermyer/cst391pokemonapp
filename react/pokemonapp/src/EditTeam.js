import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import dataSource from './dataSource';

const EditTeam = (props) => {
    let team = {
        id: '',
        name: '',
        trainer_name: '',
        description: '',
        created_at: '',
    }
    let newTeamCreation = true;

    if (props.team) {
        team = props.team;
        newTeamCreation = false;
    }

    // Hooks
    const [teamName, setTeamName] = useState(team.name);
    const [trainerName, setTrainerName] = useState(team.trainer_name);
    const [description, setDescription] = useState(team.description);
    const navigate = useNavigate();

    // state changers
    const updateTeamName = event => { setTeamName(event.target.value); }
    const updateTrainerName = event => { setTrainerName(event.target.value); }
    const updateDescription = event => { setDescription(event.target.value); }

    const saveTeam = async (team) => {
        let response;
        if (newTeamCreation)
            response = await dataSource.post('/teams', team);
        else
            response = await dataSource.put('/teams/' + team.id, team);
        console.log(response);
        console.log(response.data);
        props.onEditTeam(navigate);
    };

    const handleFormSubmit = (event) => {
        event.preventDefault();

        const editedTeam = {
            id: team.id,
            name: teamName,
            trainerName: trainerName,
            description: description,
            created_at: team.created_at,
        };
        console.log(editedTeam);
        saveTeam(editedTeam);
    };

    const handleCancel = () => {};

    return(
        <div className='container w-50'>
            <form onSubmit={handleFormSubmit}>
                <h1>{newTeamCreation ? 'Create New' : 'Edit'} Team</h1>
                <div className='form-group'>
                    <label for='teamName'>Team Name</label>
                    <input type='text' className='form-control' id='teamName' placeholder='Enter Team Name' value={teamName} onChange={updateTeamName} />

                    <label for='trainerName'>Trainer Name</label>
                    <input type='text' className='form-control' id='trainerName' placeholder='Enter Trainer Name' value={trainerName} onChange={updateTrainerName} />

                    <label for='description'>Description</label>
                    <input type='text' className='form-control' id='description' placeholder='Enter Description' value={description} onChange={updateDescription} />
                </div>
                <div align='center'>
                    <button className='btn btn-primary'>Submit</button>
                    <button className='btn btn-danger' onClick={handleCancel}>Cancel</button>
                </div>
            </form>
        </div>
    );
};

export default EditTeam;