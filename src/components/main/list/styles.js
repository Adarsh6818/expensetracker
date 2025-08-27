import { makeStyles } from '@mui/styles';
import { red, green } from '@mui/material/colors';
  
const useStyles = makeStyles((theme) => ({
   avatarIncome: {
    color: '#fff',
    backgroundColor: green[400]
  },
  avatarExpense: {
    color: '#fff',
    backgroundColor: red[400]
  },
  list: {
    maxHeight: '150px',
    overflowY: 'scroll',
  scrollbarWidth: 'none',      /* Firefox */
  // '&::-webkit-scrollbar': {    /* Chrome, Safari */
  //   display: 'none',
  // },
  },
  }));

  export default useStyles;