require('dotenv').config(); 
const mysql = require('mysql2/promise');
const bcrypt = require('bcryptjs');

const usuarios = [ 
    { 
        nome: 'Administrador',
        email: 'admin@auragames.com', 
        senha: 'admin123' 
        },
        { 
            nome: 'Tester BlackBox',
            email: 'tester@auragames.com',
            senha: 'tester123'
        },
        { 
            nome: 'Emanoel User',
            email: 'emanoel@auragames.com',
            senha: 'emanoel123'
        }
    ];
    
    async function seed() {
        const conn = await mysql.createConnection({
            host: process.env.DB_HOST,
            user: process.env.DB_USUARIO,
            password: process.env.DB_SENHA,
            database: process.env.DB_NOME,
            port: process.env.DB_PORT
        });
        console.log('Conectado ao banco.');
        for (const u of usuarios) {
            const hash = await bcrypt.hash(u.senha, 10);
            await conn.execute(
                ` INSERT INTO usuarios(nome, email, senha) VALUES (?, ?, ?) ON DUPLICATE KEY UPDATE nome = VALUES(nome), senha = VALUES(senha) `,
                [u.nome, u.email, hash]
            );
            console.log(`Usuário inserido: ${u.email}`);
        }
        await conn.end();
        console.log('Seed concluído.');
    }
    seed().catch(console.error);