import React from 'react';
import { Grid } from '@mui/material'
import { Card, CardHeader, CardContent, Typography, Divider } from '@mui/material'
import Form from './form/Form';
import useStyles from './styles'

const Main = () => {
    const classes = useStyles()
    console.log("Classes: ",classes);
    
    return(
        <Card className={classes.root}>
             <CardHeader title='Expense tracker' subheader="Powered by Speechly"/>
             <CardContent>
                <Typography align='center' variant='h5'> 
                    Total balance $100
                </Typography>
                <Typography variant='subtitle1' style={{ lineHeight: '1.5em', marginTop: '20px'}}>
                    {/* {InfoCard  Component} */}
                    Add income for $100 in Category Salary
                </Typography>
                <Divider />
                <Form />
             </CardContent>
             <CardContent className={classes.cardContent}>
                <Grid container spacing={2}>
                    <Grid size={{ xs: 12, sm: 6 }}>
                        list
                    </Grid>
                </Grid>
             </CardContent>
        </Card>
    )
}

export default Main;