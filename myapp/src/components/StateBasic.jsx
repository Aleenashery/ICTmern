import { Button, TextField } from '@mui/material'
import React, { useState } from 'react'

const StateBasic = () => {
    var[name, setName] = useState("anvi")
    var[a,seta] = useState()
    const inputHandler = (e) => {
        setName(e.target.value)
    }
    //submit button function
    const submit=() => {
      seta(name)
    }
  return (
    <div>
        <br /><br /><br /><br />
        <h1>welcome {a}</h1>
        <TextField varient ='outlined' onChange={inputHandler} />&nbsp;&nbsp;<br /><br />
        <Button variant ='contained' onClick={submit}>add</Button>
    </div>
  )
}

export default StateBasic
