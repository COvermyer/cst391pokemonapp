import React, { useState } from 'react';

const SearchForm = (props) => {
    const [inputText, setInputText] = useState('');
    
    const handleChangeInput = (event) => {
        setInputText(event.target.value);
    };

    const handleFormSubmit = (event) => {
        event.preventDefault();
        props.onSubmit(inputText);
    };
    
    return(
        <div className='container w-25'>
            <form onSubmit={handleFormSubmit}>
                <input 
                    type='text'
                    className='form-control'
                    onChange={handleChangeInput}
                    placeholder='Search teams...'
                />
            </form>
        </div>
    );
};

export default SearchForm;