import { Sequelize } from "sequelize";
import pg from 'pg';
const mysql = new Sequelize({
    dialect: 'postgres',
    dialectModule: pg,
    host: 'dpg-d4omn87pm1nc73ebalgg-a',
    port: '5432',
    database: 'database_projeto_i3a_lfml',
    username: 'user_database_projeto_i3a',
    password: 'aiQtG2EVgbNFoKOzo7tBsMQCJ2pu2YXQ'
});
/*
import mysql2 from "mysql2";

const mysql = new Sequelize({
    dialect: 'mysql',
    dialectModule: mysql2,
    host: 'localhost',
    port: '3306',
    database: 'db_filmes',
    username: 'root',
    password: 'root'
});
*/

export default mysql;