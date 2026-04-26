import React, { useState } from 'react';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import BasicDateRangePicker from '../DateRange';
import { useDispatch } from 'react-redux';
// import { setDateRange } from './features/dateRangeSlice';
// import { clearDuration } from './features/durationSlice'; // 👈 import this
import { setDateRange } from '../features/dateRangeSlice';
import { clearDuration } from '../features/durationSlice';

const Modal = () => {
    const [open, setOpen] = useState(false);
  
    const handleDateClick = () => {
      setOpen(true);
    };
  
    const handleClose = () => {
      setOpen(false);
    };
  
    const [value, setValue] = React.useState([null, null]);
    const dispatch = useDispatch();
  
    const handleSubmit = () => {
      if (value[0] && value[1]) {
        dispatch(
          setDateRange({
            startDate: value[0].format('YYYY-MM-DD'),
            endDate: value[1].format('YYYY-MM-DD'),
          })
        );
  
        dispatch(clearDuration()); // 👈 clear duration when custom range selected
      }
      handleClose(); // ✅ close modal after submit

    };


    return (
      <div>
        <Button onClick={handleDateClick}  >
          Custom Dates 
        </Button>
  
        <Dialog open={open} onClose={handleClose}>
          <DialogTitle>Select Date Range</DialogTitle>
          <DialogContent>
            <BasicDateRangePicker />
          </DialogContent>
          <DialogActions>
            <Button onClick={handleSubmit} color="primary">
Close            </Button>
          </DialogActions>
        </Dialog>
      </div>
    );
  };
  
  export default Modal;
  