require('dotenv').config();
const express = require('express');
const mysql = require('mysql2/promise');
const bcrypt = require('bcryptjs');
const cors = require('cors');
const path = require('path');
const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));
const dbConfig = { 
    host: process.env.DB_HOST,
    user: process.env.DB_USUARIO,
    password: process.env.DB_SENHA,
    database: process.env.DB_NOME 
};
app.post('/login', async (req, res) => {
    const { email, senha } = req.body;
    
    try {
        
        const conn = await mysql.createConnection(dbConfig);
        
        // propositalmente vulnerável 
        
        const sql = 
            ` SELECT * FROM usuarios 
                WHERE email = '${email}'
                `;
                
                console.log(sql);
                
                const [rows] = await conn.query(sql);
                
                if (rows.length === 0) {
                    
                    return res.status(401).json({
                        sucesso: false,
                        mensagem: 'Usuário não encontrado'
                    });
                
                }
                
                    const usuario = rows[0];
                
                    const senhaValida = await bcrypt.compare(
                            senha,
                            usuario.senha 
                        ); 
                        
                        if (!senhaValida) { 
                            
                            return res.status(401).json({ 
                                sucesso: false, mensagem: 'Senha inválida' 
                            });
                         } 
                        
                         res.json({ 
                            sucesso: true,
                             usuario: {
                                 id: usuario.id,
                                  nome: usuario.nome,
                                   email: usuario.email
                                 }, 
                                 // debug proposital
                                 
                                  debug: {
                                     sql,
                                      dados: usuario
                                     }
                                     });
                                     
                                     await conn.end();
                                    
                                    } catch (err) { 
                                        
                                        console.error(err); 
                                        
                                        res.status(500).json({
                                             sucesso: false,
                                              erro: err.message
                                             });
                                            
                                            }
                                        
                                        });
                                        
                                        app.post('/register', async (req, res) => {
                                            
                                            const { nome, email, senha } = req.body;
                                            
                                            try { 
                                                
                                                const conn = await mysql.createConnection(dbConfig); 
                                                
                                                const hash = await bcrypt.hash(senha, 10);
                                                
                                                await conn.execute( 
                                                    ` 
                                                    INSERT INTO usuarios(nome, email, senha) VALUES (?, ?, ?)
                                                    
                                                    `, 
                                                    [nome, email, hash]
                                                 ); 
                                                 
                                                 res.json({ 

                                                     sucesso: true,
                                                     mensagem: 'Conta criada'
                                                     }); 
                                                     
                                                     await conn.end();
                                                    
                                                    } catch (err) { console.error(err);
                                                        
                                                        res.status(500).json({
                                                             sucesso: false,
                                                             erro: err.message
                                                            });
                                                         }
                                                        
                                                        });
                                                        
                                                        app.listen(process.env.PORT || 3306, () => {
                                                            
                                                            console.log(` 
                                                                ==================================== 
                                                                Aura Games Server Online
                                                                ====================================
                                                                 http://localhost:3306
                                                                ==================================== 
                                                                `);
                                                             });