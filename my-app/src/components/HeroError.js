import React from 'react'

export default function HeroError({heroname}) {
    if(heroname==='Joker'){
        throw new Error('Not a hero')
    }
  return (
    <div>
        {heroname}
      
    </div>
  )
}
