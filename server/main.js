import express from 'express';
import path from 'path';

import renderer from './renderer';

const app = express();

app.enable('trust proxy');
app.use((req, res, next) => {
  console.info(`${req.method} ${req.url} - ${req.ip}`);
  next();
});

app.use(express.static(
  path.resolve(__dirname, '..', 'build'),
  { index: false, maxAge: '30d' },
));

app.use(renderer);

const port = 3000;
app.listen(port, () => console.log(`Listening on port ${port}`));
