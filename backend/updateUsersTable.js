const sqlite3 = require('sqlite3');
const { open } = require('sqlite');

async function updateTable() {
  const db = await open({
    filename: './skincare.db',
    driver: sqlite3.Database
  });

  // Agregar columnas si no existen
  await db.run(`ALTER TABLE users ADD COLUMN name TEXT;`);
  await db.run(`ALTER TABLE users ADD COLUMN age INTEGER;`);
  await db.run(`ALTER TABLE users ADD COLUMN skin_type TEXT;`);

  console.log('Tabla users actualizada con éxito');
  await db.close();
}

updateTable().catch(console.error);