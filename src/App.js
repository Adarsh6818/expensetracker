import React from 'react'
import { Grid } from '@mui/material'
import Details from './components/details/Details'

const App = () => {
  return (
    <div>
        <Grid container spacing={2} alignItems='center' justify='center' style={{ height: '100vh'}} >
            <Grid size={4}>
                <Details />
            </Grid>
            <Grid size={4} border={'solid'}>
                Main
            </Grid>
            <Grid size={4}>
                <Details />
            </Grid>
        </Grid>
    </div>
  )
}

export default App