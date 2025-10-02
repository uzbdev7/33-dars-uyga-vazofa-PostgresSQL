const { Pool } = require("pg");

const pool = new Pool({
  host: "localhost",
  user: "postgres",
  password: "12345",
  database: "foydalanuvchilar",
  port: 5432,
});

async function test() {
  try {
    // 1-table yaratish
    // const res = await pool.query(`
    //   CREATE TABLE IF NOT EXISTS users(
    //     id SERIAL PRIMARY KEY,
    //     first_name VARCHAR(50),
    //     email VARCHAR(50),
    //     last_name VARCHAR(50),
    //     password VARCHAR(50),
    //     phone_number VARCHAR(50),
    //   );
    // `);
    // console.log("Jadval yaratildi!");

        // ================== users jadvaliga malumot qoshildi.==============================
        //     const res = await pool.query(`INSERT INTO users(first_name, email, last_name, password, phone_number) VALUES
        // ('Axrorbek', 'axrorbek@gmail.com', 'Mengilov', 'pass123', '884701111'),
        // ('Sardor',   'sardor@gmail.com',   'Toirov',   'qwerty', '884702222'),
        // ('Ali',      'ali@gmail.com',      'Karimov',  'abc123', '884703333'),
        // ('Zara',     'zara@gmail.com',     'Ahmedova', 'zxcvbn', '884704444'),
        // ('Olim',     'olim@gmail.com',     'Nurmatov', 'pass456', '884705555'),
        // ('Mira',     'mira@gmail.com',     'Islomova', 'mypassword', '884706666'),
        // ('Bekzod',   'bekzod@gmail.com',   'Rashidov', 'hello123', '884707777'),
        // ('Nilufar',  'nilufar@gmail.com',  'Karimova', 'iloveyou', '884708888'),
        // ('Jasur',    'jasur@gmail.com',    'Yuldashev','secret123', '884709999'),
        // ('Madina',   'madina@gmail.com',   'Samatova','madina2025', '884710000');`)

        // jadvalni korish
        // const res = await pool.query("SELECT * FROM users;");
        // ===================================================================================


    // 2-table yaratildi...
    // const res  = await pool.query(`CREATE TABLE posts(
    // id SERIAL PRIMARY KEY,
    // title VARCHAR(50),
    // content TEXT,
    // user_id INTEGER REFERENCES users(id)
    // )`)
    // console.log("Jadval yaratildi.") 

    // =============== posts jadvaliga ma'lumot qo'shish.==================================
    // const res = await pool.query(`INSERT INTO posts(title,content,user_id) VALUES
    //     ('Node.js va PostgresSQL','Bu maqola node.js ni ulash',1),
    //     ('IT','Dasturlash olamiga hush kelibsiz',4),
    //     ('Sherlar','Muhammad Yusuf sherlari.',7),
    //     ('English world','Lets talk about yourself.',5),
    //     ('Sport turlari','Dunyo boyicha eng mashxur sport turi bu futbol.',6),
    //     ('Boks','Shahram Giyosov Osiyo chempioni boldi.',9);`)
    // 
    // const res = await pool.query(`SELECT * FROM posts;`) jadval korish uchun.
    // ====================================================================================

    //  3-table yaratish
    // const res = await pool.query(`CREATE TABLE comments(
    // id SERIAL PRIMARY KEY,
    // content TEXT,
    // post_id INTEGER REFERENCES posts(id),
    // user_id INTEGER REFERENCES users(id),
    // created_ad TIMESTAMP DEFAULT NOW()
    // )`)
    // console.log("Jadval yaratildi..")
// ===============comments ga ma'lumot qo'shildi===============================
// const res = await pool.query(`
//   INSERT INTO comments(content, post_id, user_id) VALUES
//     ('Java Script asoslarini organamiz', 2, 1),
//     ('IT olamidagi ozgarishlar.', 1, 10),
//     ('Sport turlari', 6, 5),
//     ('Jahon habarlari', 3, 2),
//     ('Suniy intelekt.', 4, 4),
//     ('Machine Learning.', 5, 7);
// `);
// console.log("yaratildi.");
// ============================================================================
const res = await pool.query(`SELECT * FROM comments;`)
    console.log(res.rows);
  } catch (err) {
    console.error("Xato:", err);
  }
}

test();


