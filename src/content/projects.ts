/*
 * Case studies. Details are taken from the résumé and from the code in each
 * public repository; nothing here describes a feature the repo doesn't have.
 */

export type CaseStudy = {
  slug: "wardgo" | "market-pulse" | "url-shortener";
  title: string;
  kicker: string;
  period: string;
  summary: string;
  stats: { value: string; label: string }[];
  problem: string;
  built: string[];
  approach: { title: string; text: string }[];
  stack: { group: string; items: string[] }[];
  outcomes: string[];
  links: { label: string; href: string }[];
};

export const projects: CaseStudy[] = [
  {
    slug: "wardgo",
    title: "Wardgo",
    kicker: "Weather-aware wardrobe and outfit stylist",
    period: "October 2026",
    summary:
      "An iPhone app that catalogs your clothes on the device and suggests a weather-aware outfit each morning, from a recommendation engine written in plain TypeScript. No account, no backend, no paid AI.",
    stats: [
      { value: "129", label: "automated tests across 9 Jest suites" },
      { value: "~88%", label: "statement coverage on the recommendation engine" },
      { value: "0", label: "accounts, servers or paid AI services needed" },
    ],
    problem:
      "Most people own plenty of clothes but fall back on the same few outfits, or dress wrong for the weather. Most outfit apps want an account, upload your photos, or charge a subscription. The goal was an app that works from what you actually own, checks the forecast, and keeps everything on your phone.",
    built: [
      "A mobile app in React Native, Expo and TypeScript, built through AI-assisted, prompt-driven development, that catalogs clothing photos in an on-device SQLite database. User data stays private: no account, no backend and no paid AI services.",
      "An outfit recommendation engine in TypeScript that scores every item on weather, occasion, color harmony and wear history, and explains each suggestion in plain English.",
      "Locks and regeneration: keep the pieces you like, re-pick the rest (or a single slot), and undo, with saved outfits, albums and a wear log on top.",
      "129 automated tests across 9 Jest suites covering the recommendation engine, database migrations and backup restore, reaching about 88% statement coverage on the engine to prevent regressions in outfit logic.",
    ],
    approach: [
      {
        title: "A scoring engine, not a black box",
        text: "The forecast becomes an effective temperature and a warmth target. Items outside their wearable range are filtered out, then each piece is scored on warmth, rain, season, formality for the occasion, preferences and how recently it was worn. The best combinations are scored again for color harmony and style coherence.",
      },
      {
        title: "Locks that are guaranteed",
        text: "Locked items are passed to the engine explicitly and never become candidates. Before a regenerated outfit is shown, a validator checks that every lock held and nothing outside the requested slot changed; any violation rejects the result and keeps the previous outfit.",
      },
      {
        title: "Local-first data",
        text: "SQLite with foreign keys enforced and versioned, transactional migrations. Outfits reference items by ID, so deleting a piece leaves a named placeholder instead of a broken outfit. Backups export and restore everything, photos included, and roll back cleanly on failure.",
      },
      {
        title: "Weather without a key",
        text: "Forecasts come from the free Open-Meteo API, with no key or account. Coordinates are rounded to about a kilometer before they leave the phone, forecasts are cached, and with no connection the engine falls back to seasonal defaults and says so.",
      },
    ],
    stack: [
      { group: "App", items: ["React Native", "Expo", "Expo Router", "TypeScript"] },
      { group: "Data", items: ["SQLite (expo-sqlite)", "On-device file storage", "Open-Meteo API"] },
      { group: "Quality", items: ["Jest", "React Native Testing Library", "ESLint"] },
    ],
    outcomes: [
      "A complete outfit stylist that runs entirely on the phone, with the forecast as its only network call.",
      "Outfit logic protected by 129 passing tests, including a 600-item wardrobe generating an outfit well within its 1.5-second budget.",
      "Every suggestion explains itself, and locked pieces are checked never to change.",
    ],
    links: [{ label: "View on GitHub", href: "https://github.com/adarsh1343/wardgo" }],
  },
  {
    slug: "market-pulse",
    title: "Market Pulse",
    kicker: "Serverless data analysis pipeline",
    period: "June 2025",
    summary:
      "An automated AWS pipeline that ingests years of Bitcoin market history, flags anomalous market shocks with an Isolation Forest, and serves the findings in a live Streamlit dashboard.",
    stats: [
      { value: "4M+", label: "historical Bitcoin data points processed" },
      { value: "0.1%", label: "most extreme intervals flagged by the Isolation Forest" },
      { value: "2", label: "analyses: weekday volatility and market-shock detection" },
    ],
    problem:
      "Spotting unusual market behavior in millions of rows of price history by eye doesn’t scale, and a one-off notebook goes stale. The goal was a pipeline that prepares the data, runs the analysis on its own, and leaves behind a dashboard anyone can explore.",
    built: [
      "An end-to-end, serverless pipeline on AWS that uses Glue to ingest and process over four million historical Bitcoin data points into PostgreSQL on Amazon RDS.",
      "A Glue analysis job that computes average daily volatility by day of the week (the “weekend effect”) and flags market shocks with an unsupervised model.",
      "A Streamlit dashboard, built with Plotly, that charts weekday volatility and plots detected anomalies on the price history.",
    ],
    approach: [
      {
        title: "Serverless ETL",
        text: "AWS Glue handles ingestion and processing, with Amazon S3 and Amazon RDS for storage, so there is no server to patch or keep running between jobs. Database credentials reach the job as Glue job parameters rather than living in code.",
      },
      {
        title: "Anomaly detection",
        text: "A scikit-learn Isolation Forest (100 estimators) scores each interval on the absolute change in price and in trading volume. Contamination is set to 0.1%, so only the most extreme moves are flagged, then written back to their own table.",
      },
      {
        title: "Volatility analysis",
        text: "Percent-change returns are resampled to daily standard deviation and averaged by weekday, turning a vague hunch about weekend trading into a chart.",
      },
      {
        title: "Resilient dashboard",
        text: "The Streamlit app reads results from RDS over SSL with cached queries, and falls back to bundled sample data if the database can’t be reached, so the demo never goes blank.",
      },
    ],
    stack: [
      { group: "AWS", items: ["AWS Glue", "Amazon S3", "Amazon RDS (PostgreSQL)"] },
      { group: "Analysis", items: ["Python", "pandas", "scikit-learn", "SQLAlchemy"] },
      { group: "Interface", items: ["Streamlit", "Plotly"] },
    ],
    outcomes: [
      "Turned more than four million raw data points into analysis-ready tables without manual steps.",
      "Replaced manual chart-reading with model-flagged anomalies plotted directly on the price history.",
      "Shipped a live, interactive dashboard that shows historical volatility and pinpoints detected anomalies.",
    ],
    links: [{ label: "View on GitHub", href: "https://github.com/adarsh1343/market-pulse-bitcoin" }],
  },
  {
    slug: "url-shortener",
    title: "URL Shortener Service",
    kicker: "Cloud-native deployment",
    period: "July 2025",
    summary:
      "A Node.js and PostgreSQL URL shortener, containerized with Docker, provisioned on AWS with Terraform, and deployed by a GitHub Actions pipeline on every push.",
    stats: [
      { value: "1", label: "push to main ships a release" },
      { value: "100%", label: "of the infrastructure defined in Terraform" },
      { value: "0", label: "SSH keys or tokens stored in the repo" },
    ],
    problem:
      "A URL shortener is a small app, which made it a good way to practice the hard part: running it the way production services run. That meant reproducible infrastructure, an identical runtime from laptop to cloud, hands-off delivery, and access locked down from the start.",
    built: [
      "A Node.js and Express service backed by PostgreSQL that turns long URLs into short links and redirects them.",
      "Docker images for the app, with Docker Compose running the app and database containers together on one network.",
      "Terraform that provisions a custom VPC, public subnet, internet gateway, route tables, security group and an EC2 instance.",
      "A GitHub Actions pipeline that builds the image, pushes it to Docker Hub, and deploys it to EC2 over SSH.",
    ],
    approach: [
      {
        title: "Containers first",
        text: "The app and PostgreSQL run as containers from the first commit, so the environment on EC2 is the one tested locally with a single docker compose up.",
      },
      {
        title: "Infrastructure as code",
        text: "Every AWS resource, from the VPC to the instance, is declared in Terraform. Setup is a plan and an apply instead of clicks in a console, which cuts setup time and removes manual errors.",
      },
      {
        title: "Zero-touch delivery",
        text: "A push to main triggers the workflow: build the image, push it to Docker Hub, SSH into the instance, pull the new image and replace the running containers.",
      },
      {
        title: "Security by configuration",
        text: "Security groups restrict which traffic can reach the instance, and the SSH key and API tokens live in GitHub Actions Secrets rather than in the repository.",
      },
    ],
    stack: [
      { group: "Application", items: ["Node.js", "Express", "PostgreSQL"] },
      { group: "Delivery", items: ["Docker", "Docker Hub", "GitHub Actions"] },
      { group: "AWS", items: ["Terraform", "Amazon EC2", "Amazon VPC", "Security groups"] },
    ],
    outcomes: [
      "Zero-touch deployment: merging to main is the entire release process.",
      "The whole environment can be planned, reviewed, rebuilt or torn down from the Terraform code.",
      "Credentials and network access are handled by configuration, not by convention.",
    ],
    links: [{ label: "View on GitHub", href: "https://github.com/adarsh1343/url-shortener-service" }],
  },
];
