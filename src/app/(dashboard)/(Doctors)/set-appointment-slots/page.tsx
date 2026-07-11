"use client";
import * as React from "react";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { DateCalendar } from "@mui/x-date-pickers/DateCalendar";
import { Box, Button, Container } from "@mui/material";
import TimeSchedule from "@/app/utils/form-inputs/TimeSchedule";
import dayjs, { Dayjs } from "dayjs";
import ReusableForm from "@/app/utils/form/ReusableForm";

const Page = () => {
  const [selectedTime, setSelectedTime] = React.useState<string | null>(null);
  const [selectedDate, setSelectedDate] = React.useState<Dayjs | null>(dayjs());

  const handleSubmit = () => {
    console.log(selectedTime, selectedDate);
  };

  return (
    <Container
      sx={{
        backgroundColor: "#ffff",
      }}
    >
      <ReusableForm onSubmit={handleSubmit}>
        <Box sx={{ py: 4 }}>
          <Box sx={{ mb: 4 }}>
            <LocalizationProvider dateAdapter={AdapterDayjs}>
              <DateCalendar
                value={selectedDate}
                onChange={setSelectedDate}
                disablePast
              />
            </LocalizationProvider>
          </Box>

          <Box sx={{ mb: 4 }}>
            <TimeSchedule
              setOnclick={setSelectedTime}
              selectedTime={selectedTime}
            />
          </Box>

          <Button
            type="submit"
            variant="contained"
            color="primary"
            fullWidth
            size="large"
            disabled={!selectedTime}
          >
            Set time schedule
          </Button>
        </Box>
      </ReusableForm>
    </Container>
  );
};

export default Page;
