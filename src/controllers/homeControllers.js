const getHomePage = (req, res) => {
  return res.render("homePage");
};

const getAbout = (req, res) => {
  return res.render("./test/about");
};

export default {
  getHomePage,
  getAbout,
};
