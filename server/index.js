// Inicia a API e serve o build de produção na mesma origem.
import { createApp } from "./app.js";
import { pool } from "./db.js";

const port = Number(process.env.PORT ?? 3000);
createApp(pool).listen(port, () => console.log(`Sincro ouvindo na porta ${port}.`));
