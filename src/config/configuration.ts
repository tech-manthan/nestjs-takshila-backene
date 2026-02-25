export default () => ({
  port: parseInt(process.env.PORT!, 10) || 3000,
  //   database: {
  //     host: process.env.DB_HOST,
  //     port: parseInt(process.env.DB_PORT!, 10) || 5432,
  //     user: process.env.DB_USER,
  //     name: process.env.DB_NAME,
  //     password: process.env.DB_PASSWORD,
  //   },
  databaseURL: process.env.DATABASE_URL,
  jwtSecret: process.env.JWT_SECRET,
  refreshTokenSecret: process.env.REFERSH_TOKEN_SECRET,
});
