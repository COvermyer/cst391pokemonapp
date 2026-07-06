import React from 'react';
import TeamList from './TeamList';
import SearchForm from './SearchForm';

const SearchTeams = (props) => {
    return(
        <div className='container'>
            <SearchForm onSubmit={props.updateSearchResults} />
            <TeamList teamList={props.teamList} onClick={props.updateSingleTeam} onDeleteTeam={props.onDeleteTeam}/>
        </div>
    );
};

export default SearchTeams;