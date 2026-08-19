import React from 'react'

function List() {
    const name = ["mani", "girija", "latha", "adithi", "suganya"]
    const nameList = name.map((names) => <li>{names}</li>)

    const people = [{
        id: 0,
        name: 'Creola Katherine Johnson',
        profession: 'mathematician',
    }, {
        id: 1,
        name: 'Mario José Molina-Pasquel Henríquez',
        profession: 'chemist',
    },{
      id: 2,
      name: 'Subrahmanyan Chandrasekhar',
      profession: 'astrophysicist',
      }];
    
     const listItems = people.map(person => <li>{person.name}</li>)
    
      return (
        <div>
            <p>list</p>
            {name[2]}
            <p>{nameList}</p>

            <p>{name.map((names) => <li>{names}</li>)}</p>
        </div>
      )
    }

export default List