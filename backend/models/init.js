import db from "../config/db.js";

async function init() {
  try {
    await db.query(`
      CREATE TABLE IF NOT EXISTS resumes (
        id SERIAL PRIMARY KEY,
        resume JSONB NOT NULL
      );
    `);

    console.log("Resumes table created");

    await db.query(`
      CREATE TABLE IF NOT EXISTS job_descriptions (
        id SERIAL PRIMARY KEY,
        job_description JSONB NOT NULL
      );
    `);

    console.log("Job descriptions table created");

    await db.query(`
      CREATE TABLE IF NOT EXISTS screenings (
        id SERIAL PRIMARY KEY,
        resume_id INTEGER NOT NULL
          REFERENCES resumes(id)
          ON DELETE CASCADE,
        jd_id INTEGER NOT NULL
          REFERENCES job_descriptions(id)
          ON DELETE CASCADE,
        score INTEGER NOT NULL
          CHECK (score >= 1 AND score <= 10),
        reason TEXT NOT NULL
      );
    `);

    console.log("Screenings table created");

  } catch (error) {
    console.error("Database initialization failed:", error);
  } finally {
    await db.end();
  }
}

init();