import { makeStyles } from '@mui/styles';
import { red, green } from '@mui/material/colors';
  
const useStyles = makeStyles((theme) => ({
   avatarIncome: {
    color: '#fff',
    backgroundColor: green[500],
  },
  avatarExpense: {
    color: '#AA4A44', 
    backgroundColor: red[500],
  },
  list: {
    maxHeight: '150px',
    overflow: 'auto',
  },
  }));

  export default useStyles;