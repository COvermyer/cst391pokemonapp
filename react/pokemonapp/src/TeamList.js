import React from 'react';
import TeamCard from './TeamCard';
import { useNavigate } from 'react-router-dom';

const TeamList = (props) => {
    const navigate = useNavigate();

    const handleSelectOne = (teamId, uri) => {
        props.onClick(teamId, navigate, uri);
    };

    const teams = props.teamList.map((team) => {
        return(
            <TeamCard 
                key={team.id}
                id={team.id}
                name={team.name}
                trainer={team.trainer_name}
                description={team.description}
                created={team.created_at}
                onClick={handleSelectOne}
                onDelete={props.onDeleteTeam}
            />
        );
    });

    return (
        <div className="container py-4">
            <div className="row row-cols-1 row-cols-md-3 g-4 justify-content-center">
                {teams}
            </div>
        </div>
    );
};

export default TeamList;