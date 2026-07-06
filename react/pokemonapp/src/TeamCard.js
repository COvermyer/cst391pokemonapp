import React from 'react';

const TeamCard = (props) => {
    const handleClick = (uri) => {
        props.onClick(props.id, uri)
    }

    const handleDelete = () => {
        // console.log("[TeamCard] Deleting ID: ", props.id);
        props.onDelete(props.id)
    };

    return(
        <div>
            <div className="card shadow h-100" style={{ width: '18rem' }}>
                <div className="card-header">
                    <h4>{props.name}</h4>
                </div>
                <div className="card-body">
                    <p><strong>Trainer:</strong> {props.trainer}</p>
                    <p><strong>Description:</strong> {props.description}</p>
                    <p><strong>Created At:</strong> {props.created}</p>
                    <h5 className="mt-4">Pokémon:</h5>
                    <ul className="list-group">
                        {/* Put Pokemon List here  */}
                    </ul>
                </div>
                <div className="card-footer">
                    <button 
                        className='btn btn-outline btn-primary btn-sm'
                        onClick={() => handleClick('/show/')}
                    >
                        Details
                    </button>
                    <button 
                        className="btn btn-outline-primary btn-sm ms-2"
                        onClick={() => handleClick('/edit/')}    
                    >
                        Edit
                    </button>
                    <button 
                        className="btn btn-danger btn-sm ms-2"
                        onClick={handleDelete}
                    >
                        Delete
                    </button>
                </div>
            </div>
        </div>
    );
};

export default TeamCard;