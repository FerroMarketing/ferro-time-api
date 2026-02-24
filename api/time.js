export default function handler(req, res) {
  const now = new Date();

  const formatted = now.toLocaleString("en-AU", {
    timeZone: "Australia/Melbourne",
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
    hour12: true
  });

  res.status(200).json({
    current_time: formatted,
    timezone: "Australia/Melbourne"
  });
}
