import { useState } from "react";
import { Card, CardContent, CardActions, Typography, IconButton } from "@mui/material";
import PlayArrowIcon from '@mui/icons-material/PlayArrow';
import PauseIcon from '@mui/icons-material/Pause';

const Timer = ({timeLeft, isRunning, name, onStop, onStart}) => {
  const formatTwoDigits = (number) => {
    return number.toString().padStart(2, '0')
  }
  const formatTime = () => {
    const hour = Math.floor(timeLeft / 3600)
    const minute = Math.floor(timeLeft % 3600 / 60)
    const second = Math.floor(timeLeft % 60)
    return formatTwoDigits(hour) + ':' + formatTwoDigits(minute) + ':' + formatTwoDigits(second)
  }
  return (
    <Card sx={{ minWidth: 275, mb: 2 }}>
      <CardContent>
        <Typography variant="h5" color="text.secondary" gutterBottom>{name}</Typography>
        <Typography variant="h3" component="div">
        {formatTime()}
        </Typography>
      </CardContent>
      <CardActions sx={{justifyContent: 'center'}}>
        <IconButton onClick={!isRunning ? onStart : onStop}>
          {!isRunning 
          ? <PlayArrowIcon /> 
          : <PauseIcon />}
        </IconButton>
      </CardActions>
    </Card>
  );
};

export default Timer;
