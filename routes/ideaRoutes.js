import express from 'express';
const router = express.Router({ mergeParams: true });

// @route         GET /api/ideas
// @description   Get all ideas
// @access        public
router.get('/', (req, res) => {
  const ideas = [
    { id: 1, title: 'Idea 1', description: 'This is idea 1' },
    { id: 2, title: 'Idea 2', description: 'This is idea 2' },
    { id: 3, title: 'Idea 3', description: 'This is idea 3' },
  ];

  res.json(ideas);
});

// @route         POST /api/ideas
// @description   create new idea
// @access        private

router.post('/', (req, res) => {
  const { title } = req.body;
  console.log(req.body);

  res.send('Porsd');
});

export default router;
