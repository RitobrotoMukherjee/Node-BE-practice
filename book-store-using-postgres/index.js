const http = require('http');
const server = require('./server/server');

const app = http.createServer(server);

app.listen(process.env.PORT, () => {
  console.log(`Server is running on : http://localhost:${process.env.PORT}`);
});
