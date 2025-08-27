import React from "react";
import {
  List as MUIList,
  ListItem,
  ListItemAvatar,
  ListItemText,
  Avatar,
  IconButton,
  Slide,
  ListItemSecondaryAction,
} from "@mui/material";
import { green, red } from "@mui/material/colors";
import MoneyOffIcon from "@mui/icons-material/MoneyOff";
import DeleteIcon from "@mui/icons-material/Delete";
import useStyles from "./styles";
import { createTheme, ThemeProvider } from "@mui/material/styles";

const List = () => {
  const theme = createTheme();

  const classes = useStyles();
  console.log("Adarsh: ", classes);

  const transactions = [
    {
      id: 1,
      type: "Income",
      category: "salary",
      amount: 5,
      date: "Wed Aug 27",
    },
    {
      id: 2,
      type: "Expense",
      category: "Pets",
      amount: 50,
      date: "Wed Aug 28",
    },
    {
      id: 3,
      type: "Income",
      category: "salary",
      amount: 5,
      date: "Wed Aug 27",
    },
  ];

  return (
    <ThemeProvider theme={theme}>
      <MUIList dense={false} className={classes.list}>
        {transactions.map((transaction) => (
          <Slide
            direction="down"
            in
            mountOnEnter
            unmountOnExit
            key={transaction.id}
          >
            <ListItem
            // secondaryAction={

            //   <IconButton edge="end" aria-label="delete" onClick="">
            //     + <Delete />+{console.log("Adarsh: ", transaction)}
            //   </IconButton>
            // }
            >
              <ListItemAvatar>
                <Avatar
                  sx={{
                    bgcolor: transaction.type === "Income" ? green[400] : red[400],
                    color: "#fff",
                  }}
                >
                  <MoneyOffIcon />
                </Avatar>
              </ListItemAvatar>

              <ListItemText
                primary={transaction.category}
                secondary={`$${transaction.amount} - ${transaction.date}`}
              />

              {/* <ListItemButton>
     <ListItemText primary="John Doe" />
   </ListItemButton> */}

              <ListItemSecondaryAction>
                <IconButton
                  edge="end"
                  aria-label="delete"
                  onClick={() => console.log("delete clicked")}
                >
                  <DeleteIcon />
                </IconButton>
              </ListItemSecondaryAction>
            </ListItem>
          </Slide>
        ))}
      </MUIList>
    </ThemeProvider>
  );
};

export default List;
