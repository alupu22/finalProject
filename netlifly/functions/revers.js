const fetch = require("node-fetch");

exports.handler = async function (event, context) {
  const { lat, lon, format } = event.queryStringParameters;

  if (!lat || !lon) {
    return {
      statusCode: 400,
      body: "Missing lat or lon parameter",
    };
  }

  try {
    // Fetch direct la Nominatim
    const response = await fetch(
      `https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lon}&format=${
        format || "jsonv2"
      }`,
      { headers: { "User-Agent": "Your-App-Name/1.0" } }
    );

    const data = await response.json();

    // Return raw JSON
    return {
      statusCode: 200,
      body: JSON.stringify(data),
      headers: { "Content-Type": "application/json" },
    };
  } catch (err) {
    return {
      statusCode: 500,
      body: "Failed to fetch from Nominatim",
    };
  }
};
