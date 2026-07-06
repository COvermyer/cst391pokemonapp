import React from 'react';
import { useNavigate } from 'react-router-dom';

const OneTeam = (props) => {
    const navigate = useNavigate();

    if (!props.team) {
        console.log("No team selected");
        navigate('/');
    }

    const handleBack = () => { navigate('/'); };

    const handleEdit = () => { navigate('/edit/' + props.team.id); };

    return (
        <div className="container mt-5">
            <div className="card shadow">

                <div className="card-header bg-primary text-white">
                    <h2>{props.team.name}</h2>
                </div>

                <div className="card-body">

                    <h5>Trainer</h5>
                    <p>{props.team.trainer_name}</p>

                    <h5>Description</h5>
                    <p>{props.team.description}</p>

                    <h5>Created</h5>
                    <p>{new Date(props.team.created_at).toLocaleDateString()}</p>

                    <hr />

                    <h4>Pokémon</h4>

                    {props.team.pokemon && props.team.pokemon.length > 0 ? (
                        <ul className="list-group mb-3">
                            {props.team.pokemon.map((pokemon) => (
                                <li
                                    key={pokemon.id}
                                    className="list-group-item"
                                >
                                    {pokemon.name}
                                </li>
                            ))}
                        </ul>
                    ) : (
                        <p>This team has no Pokémon.</p>
                    )}

                    <div className="d-flex justify-content-between mt-4">
                        <button
                            className="btn btn-secondary"
                            onClick={handleBack}
                        >
                            Back
                        </button>

                        <button
                            className="btn btn-warning"
                            onClick={handleEdit}
                        >
                            Edit Team
                        </button>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default OneTeam;