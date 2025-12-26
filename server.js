const express = require("express");
const pool = require("./db");
const app = express();
const port = 9000;

app.use(express.json());

// routes
app.get("/", async (req, res) => {
  try {
    const data = await pool.query(`SELECT * FROM school`);
    res.status(200).send({
      children: data?.rows,
    });
  } catch (error) {
    console.log(error);
    res.statusCode(500);
  }
});

app.post("/", async (req, res) => {
  const { name, location } = req.body;
  try {
    await pool.query(
      `
        INSERT INTO school(name, address)
        VALUES(
            $1, $2
        )
        `,
      [name, location]
    );
    res.status(200).send({
      message: "Successfully added child",
    });
  } catch (error) {
    console.log(error);
    res.statusCode(500);
  }
});

app.get("/setup", async (req, res) => {
  try {
    await pool.query(`
        CREATE TABLE school(
            id SERIAL PRIMARY KEY,
            name VARCHAR(100),
            address VARCHAR(100)
        )
        `);
    res.status(200).send({
      message: "Successfully created table",
    });
  } catch (error) {
    console.log(error);
    res.status(500).send(error?.message)
  }
});

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
