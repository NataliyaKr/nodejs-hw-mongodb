import express from 'express';

const setupServer = () => {
  const app = express();

  const PORT = 3000;

  app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
  });

  app.use((req, res) => {
    res.status(404).json({
      message: 'Not found',
    });
  });
};

export default setupServer;
