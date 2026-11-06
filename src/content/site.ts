/*
 * Site-wide details. Everything here comes from the résumé.
 */

export const site = {
  name: "Adarsh Kessani",
  firstName: "Adarsh",
  role: "Software developer",
  school: "University of South Florida",
  location: "Tampa, FL",
  description:
    "Adarsh Kessani is a software developer and Information Technology student at the University of South Florida, building cloud infrastructure, data pipelines and automation.",
  email: "mohit123nandlal@gmail.com",
  /**
   * Set to a path under public/ (e.g. "/resume.pdf") once the file is added.
   * While it's null, no résumé link is shown anywhere.
   */
  resume: "/Adarsh-Kessani-Resume.pdf" as string | null,
  headshot: "/headshot.jpg",
  links: {
    linkedin: "https://linkedin.com/in/akessani",
    github: "https://github.com/adarsh1343",
  },
};
