import "reflect-metadata";
import { DataSource } from "typeorm";
import { User } from "./entities/User";
import { app } from "./app"; // Importa app correctamente

export const AppDataSource = new DataSource({
    type: "mysql",
    host: "65.99.225.56",
    port: 3306,
    username: "poncedev_usprueba",
    password: "X.YxVP#@mUFR$RS5",
    database: "poncedev_dbprueba",
    synchronize: true,
    logging: false,
    entities: [User],
});

AppDataSource.initialize()
    .then(() => {
        console.log("Database connected");
        app.listen(3001, () => console.log("Server running on port 3001"));
    })
    .catch((error) => console.log(error));
