import { useRef, useState, useEffect } from "react";

import Timer from "./Timer";

function TimersDashboard() {
  const [timerInfo, setTimerInfo] = useState({
    timeLeft: 10,
    isRunning: true,
    name: 'Cooking Pasta'
  })

  const intervalIdRef = useRef(null)

  const handleStop = () => {
    setTimerInfo(prevTimerInfo => {
      return {...prevTimerInfo, isRunning: false}
    })
  }

  const handleStart = () => {
    setTimerInfo(prevTimerInfo => {
      return {...prevTimerInfo, isRunning: true}
    })
  }

  useEffect(() => {
    console.log('%cEFFECT IS RUNNING!', 'color: green; font-weight: bold;');
    if (timerInfo.isRunning) {
      intervalIdRef.current = setInterval(() => {
        setTimerInfo(prevTimerInfo => {
          if (prevTimerInfo.timeLeft > 0) {
            return {...prevTimerInfo, timeLeft: prevTimerInfo.timeLeft - 1}
          }
          return {...prevTimerInfo, timeLeft: 0, isRunning: false}
        })
      }, 1000)
    }
    return () => {
      console.log('%cEFFECT IS CLEANING UP!', 'color: red; font-weight: bold;');
      clearInterval(intervalIdRef.current)
    }
  }, [timerInfo.isRunning])

  return (
    <>
      <Timer {...timerInfo} onStart={handleStart} onStop={handleStop}/>
    </>
  );
}

export default TimersDashboard;
