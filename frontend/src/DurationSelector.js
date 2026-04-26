import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { Button, Stack } from "@mui/material";
import { setDuration } from "./features/durationSlice";
import { clearDateRange } from "./features/dateRangeSlice";

const durations = [1, 3, 6, 12, 24];

const DurationSelector = () => {
  const dispatch = useDispatch();
  const selectedDuration = useSelector(
    (state) => state.duration.selectedDuration
  );

  const handleClick = (months) => {
    dispatch(setDuration(`${months} month`));
    dispatch(clearDateRange());
  };

  return (
    <Stack direction="row" spacing={1}>
      {durations.map((months) => {
        const value = `${months} month`;
        const isSelected = selectedDuration === value;

        return (
          <Button
            key={months}
            variant={isSelected ? "contained" : "outlined"}
            color={isSelected ? "primary" : "inherit"}
            onClick={() => handleClick(months)}
            sx={{
              fontWeight: isSelected ? "bold" : "normal",
              borderRadius: "8px",
            }}
          >
            {months}M
          </Button>
        );
      })}
    </Stack>
  );
};

export default DurationSelector;