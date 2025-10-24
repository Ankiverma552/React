import React from 'react'

// export default function PersonList(props) {
//   return (
//     <div>
//        <h2>I am {props.person.name}. I know {props.person.skill}</h2>
//     </div>
//   )
// }

// export default function PersonList({person}) {
//     return (
//       <div>
//          <h2>I am {person.name}. I know {person.skill}</h2>
//       </div>
//     )
//   }

export default function PersonList({name}) {
    return (
      <div>
         <h2>I am {name}</h2>
      </div>
    )
  }
