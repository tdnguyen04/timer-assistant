import { useRef, useState, useEffect } from "react";
import "./App.css";
import TimersDashboard from "./Components/TimersDashboard";
import AddIcon from "@mui/icons-material/Add";
import {
  Box,
  Button,
  Fab,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  TextField,
  Typography,
} from "@mui/material";

function App() {
  const [open, setOpen] = useState(false);
  const [timerInfo, setTimerInfo] = useState(null);

  const handleOpenDialog = () => {
    setOpen(true);
  };

  const handleCloseDialog = () => {
    setOpen(false);
  };

  const handleAddTimer = (e) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const formJson = Object.fromEntries(formData.entries());
    const name = formJson.name;
    const minutes = parseInt(formJson.minutes);
    setTimerInfo({
      timeLeft: minutes * 60,
      isRunning: false,
      name: name,
    });
    handleCloseDialog();
  };

  return (
    <Box>
      <Fab color="primary" aria-label="add" onClick={handleOpenDialog}>
        <AddIcon />
      </Fab>
      {timerInfo && (
        <TimersDashboard timerInfo={timerInfo} setTimerInfo={setTimerInfo} />
      )}
      <Dialog
        open={open}
        onClose={handleCloseDialog}
        slotProps={{ paper: { component: "form", onSubmit: handleAddTimer } }}
      >
        <DialogTitle>Create a New Timer</DialogTitle>
        <DialogContent>
          <TextField
            autoFocus
            required
            margin="dense"
            id="name"
            name="name"
            label="Timer Name"
            type="text"
            fullWidth
            variant="standard"
          />
          <TextField
            required
            margin="dense"
            id="minutes"
            name="minutes"
            label="Duration (Minutes)"
            type="number"
            fullWidth
            variant="standard"
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseDialog}>Cancel</Button>
          <Button type="submit">Add Timer</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}

export default App;
