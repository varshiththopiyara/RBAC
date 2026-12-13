const axios = require("axios");
const holidayCache = new Map();
const getNationalHolidays = async (year) => {
  try {
    if (holidayCache.has(year)) {
      return holidayCache.get(year);
    }
    // const response = await axios.get(
    //   "https://calendarific.com/api/v2/holidays",
    //   {
    //     params: {
    //       api_key: process.env.CALENDARIFIC_API_KEY,
    //       county: "IN",
    //       year: year,
    //       type: "national",
    //     },
    //   },
    // );
    const params = {
      api_key: process.env.CALENDARIFIC_API_KEY?.trim(),
      country: "IN",
      year: String(year),
      type: "national",
    };
    console.log("Request details:", {
      api_key_present: Boolean(params.api_key),
      country: params.country,
      year: params.year,
    });
    const response = await axios.get(
      "https://calendarific.com/api/v2/holidays",
      { params },
    );
    const holidays = response.data.response.holidays.map((holiday) => ({
      name: holiday.name,
      date: holiday.date.iso,
    }));
    holidayCache.set(year, holidays);
    return holidays;
  } catch (error) {
    // catch (error) {
    //     console.error("Error fetching naotional holidays:", error.message);
    //     throw new Error("Failed to fetch national holidays");
    //   }
    console.log("HTTP Status:", error.response?.status);
    console.log(
      "Calendarific response:",
      JSON.stringify(error.response?.data, null, 2),
    );

    throw new Error("Failed to fetch national holidays");
  }
};
const isNationalHoliday = async (dateString) => {
  const year = Number(dateString.split("-")[0]);
  const holidays = await getNationalHolidays(year);
  //   const formattedDate = date.toISOString().slice(0, 10);
  return holidays.find((holiday) => holiday.date === dateString) || null;
};
module.exports = {
  getNationalHolidays,
  isNationalHoliday,
};
