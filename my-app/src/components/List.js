import React from 'react';
import PersonList from './PersonList';

export default function List() {
    const persons = [
        {
            id: 1,
            name: 'Ankita',
            skill: 'abc'
        },
        {
            id: 2,
            name: 'Nikita',
            skill: 'def'
        },
        {
            id: 3,
            name: 'Nandita',
            skill: 'ghi'
        },
    ]
    const names =['Ankkta', 'Nikita', 'Nandita']
    let personList=persons.map(person => (
       <PersonList key={person.id} person={person}/>
    ))
    let nameList=names.map((name,index) => (
        <PersonList key={index} name={name}/>
     ))

     //https://codepen.io/gopinav/pen/gQpepq - for index issue
    return (
        // <div>
        //     {persons.map(i => (
        //         <h2>I am {i.name}. I know {i.skill}</h2>
        //     ))}
        // </div>
        // <div>{personList}</div>
        <div>{nameList}</div>
    )
}
