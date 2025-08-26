import React from "react";
import {
  List as MUIList,
  ListItem,
  ListItemAvatar,
  ListItemText,
  Avatar,
  IconButton,
  Slide
} from "@mui/material";
import { Delete, MoneyOff } from "@mui/icons-material";
import useStyles from "./styles";

const List = () => {
  const classes = useStyles();

  const transactions = [
    {
      id: 1,
      type: "Income",
      category: "salary",
      amount: 5,
      date: new Date(),
    },
  ];

  return (
    <MUIList dense={false} className={classes.list}>
      {transactions.map((transaction) => (
        <Slide direction="down" key={transaction.id}>
          <ListItem
            secondaryAction={
            
              <IconButton edge="end" aria-label="delete" onClick="">
                + <Delete />+{console.log("Adarsh: ", transaction)}
              </IconButton>
            }
          >
            <ListItemAvatar>
              <Avatar
                className={
                  transaction.type === "Income"
                    ? classes.avatarIncome
                    : classes.avatarExpense
                }
              >
                <MoneyOff />
              </Avatar>
            </ListItemAvatar>

            <ListItemText 
              primary={transaction.category}
              secondary={`Hello ${transaction.amount} - ${transaction.date}`}
            />

            {/* <ListItemSecondaryAction>
              <IconButton edge='end' aria-label='delete' onClick="">
                <Delete />
              </IconButton>
            </ListItemSecondaryAction>  */}
          </ListItem>
        </Slide>
      ))}
    </MUIList>
  );
};

export default List;
