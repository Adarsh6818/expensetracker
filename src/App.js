import React from 'react'
import { Grid } from '@mui/material'
import Details from './components/details/Details'
import Main from './components/main/Main'
// import useStyles from './styles';

const App = () => {

    // const classes = useStyles();

  return (
    <div>
        <Grid container spacing={2} alignItems='center' justify='center' style={{ height: '100vh'}} >
            <Grid size={{ xs: 12, sm: 4 }} >
                <Details title='Income' />
            </Grid>
            <Grid size={{ xs: 12, sm: 3 }}>
                <Main />
            </Grid>
            <Grid size={{ xs: 12, sm: 4 }} > 
                <Details title='Expense'/>
            </Grid>
        </Grid>
    </div>
  )
}

export default App