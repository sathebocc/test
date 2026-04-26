import * as React from 'react';
import dayjs from 'dayjs';
import { useDispatch } from 'react-redux';
import { setDateRange } from './features/dateRangeSlice';
import { clearDuration } from './features/durationSlice'; // 👈 import this

import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { DateRangePicker } from '@mui/x-date-pickers-pro/DateRangePicker';
import { DemoContainer } from '@mui/x-date-pickers/internals/demo';
import { Button } from '@mui/material';

export default function BasicDateRangePicker() {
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
  };

  return (
    <LocalizationProvider dateAdapter={AdapterDayjs}>
      <DemoContainer components={['DateRangePicker']}>
        <DateRangePicker
          value={value}
          onChange={(newValue) => setValue(newValue)}
        />
        <Button variant="contained" onClick={handleSubmit} sx={{ mt: 2 }}>
          Submit
        </Button>
      </DemoContainer>
    </LocalizationProvider>
  );
}