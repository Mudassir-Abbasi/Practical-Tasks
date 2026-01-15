import React from 'react'

const Cards = ( {name, rollNumber, batch, favoriteLanguage}) => {
    return (
        <div>
            <div>
            <h1>Student Card</h1>
            <p>Name: {name}</p>
            <p>RollNumber: {rollNumber}</p>
            <p>Batch: {batch}</p>
            <p>FavoriteLanguage: {favoriteLanguage}</p>
        </div>
        </div>
    )
}

export default Cards
