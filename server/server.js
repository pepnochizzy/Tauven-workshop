//import all
import express, { application } from "express";
import cors from "cors";
import { db } from "./dbConnection.js";

//configure
const app = express();
app.use(express.json());
app.use(cors());

const PORT = 8080;
app.listen(PORT, () => {
  console.info(`Server is running from port:${PORT}`);
});

app.get("/", (req, res) => {
  // res.json(`Welcome to the server. GET comfy!`);
  res.send("<h1>Welcome to the spell creation server. GET comfy!</h1>");
});

//TODO: CREATE data from form values and send to database
app.post("/new-spell", (req, res) => {
  //recieve data
  const newSpell = req.body.formValues;
  console.log(newSpell);
  //query database to INSERT data into spells table
  const query = db.query(
    `INSERT INTO spells (name, level, school, tag, casting_time, range, components, duration, description, classes) VALUES($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)`,
    [
      newSpell.spellname,
      newSpell.level,
      newSpell.school,
      newSpell.tag,
      newSpell.castTime,
      newSpell.range,
      newSpell.components,
      newSpell.duration,
      newSpell.description,
      newSpell.classes,
    ]
  );
  res.json({ status: "success!", values: newSpell }); //just to see
});
