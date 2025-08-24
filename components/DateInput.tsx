import React, { useState } from "react";
import { Calendar } from 'react-native-calendars';
const DateInput = () => {
  const [selected, setSelected] = useState("");
  return (
    <>
      <Calendar
        onDayPress={(day) => {
          setSelected(day.dateString);
        }}
        markedDates={{
          [selected]: {
            selected: true,
            disableTouchEvent: true,
            // selectedDotColor: "orange",
          },
        }}
      />

      {/* <TextInput
        placeholder="Select DOB"
        mode="outlined"
        // value={search}
        // onChangeText={setSearch}
        style={commonStyles.search}
        right={<TextInput.Icon icon="calendar" />}
      /> */}
    </>
  );
};

export default DateInput;
