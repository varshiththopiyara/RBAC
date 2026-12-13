require("dotenv").config();
console.log(
  "API key loaded:",
  Boolean(process.env.CALENDARIFIC_API_KEY)
);

console.log(
  "API key length:",
  process.env.CALENDARIFIC_API_KEY?.length
);

const {
  getNationalHolidays,
  isNationalHoliday,
} = require("./services/holidayService");

const test = async () => {
  const holidays = await getNationalHolidays(2026);
  (console.log("Indian National Holidays"), holidays);
  const result = await isNationalHoliday(new Date("2026-12-25T00:00:00.000Z"));
  console.log("Holiday Check:", result);
};

test();
