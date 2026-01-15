import React from 'react'
import Cards from './Cards'
import {Link} from 'react-router-dom'

const Student = () => {
    const student =[
        {id: 1, name: "Mudassir", batch: 16, rollNumber: 235489, favoriteLanguage: "Js"},
        {id: 2, name: "Ali", batch: 16, rollNumber: 235689, favoriteLanguage: "C++"}
      ]
    return (
        <div>
            <div>
        {student.map( (st) => (
          <Cards 
            key={st.id}
            name={st.name}
            batch={st.batch}
            rollNumber={st.rollNumber}
            favoriteLanguage={st.favoriteLanguage}
          />
        ))}
      </div>
            <Link to="/login">Login</Link>
        </div>
    )
}

export default Student
