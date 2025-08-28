function workingHours(req, res, next) {
  const now = new Date();
  const day = now.getDay(); // 0 = Sunday, 6 = Saturday
  const hour = now.getHours();

  if (day >= 1 && day <= 5 && hour >= 9 && hour < 17) {
    next(); // Allow access
  } else {
    res.send("<h1>Sorry, the website is only available during working hours (Mon–Fri, 9–17)</h1>");
  }
}

module.exports = workingHours;
