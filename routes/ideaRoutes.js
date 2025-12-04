import express from 'express';
const router = express.Router({ mergeParams: true });
import Idea from '../models/Idea.js';
import mongoose from 'mongoose';

// @route         GET /api/ideas
// @description   Get all ideas
// @access        public
router.get('/', async (req, res, next) => {
  try {
    const ideas = await Idea.find({});
    res.status(200).json(ideas);
  } catch (err) {
    console.log(err);
    next(err);
  }
});

// @route         GET /api/ideas/:id
// @description   Get a single idea
// @access        public
router.get('/:id', async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      res.status = 404;
      throw new Error('Idea Not Found');
    }

    const idea = await Idea.findById(req.params.id);

    if (!idea) {
      res.status = 404;
      throw new Error('Idea Not Found');
    }
    res.status(200).json(idea);
  } catch (err) {
    console.log(err);
    next(err);
  }
});

// @route         POST /api/ideas
// @description   create new idea
// @access        private

router.post('/', async (req, res, next) => {
  try {
    const { title, summary, description, tags } = req.body;

    if (
      !title?.trim() ||
      !summary?.trim() ||
      !description?.trim() ||
      !tags?.trim()
    ) {
      res.status = 404;
      throw new Error('All Fields are required ');
    }

    const newIdea = new Idea({
      title,
      summary,
      description,
      tags:
        typeof tags === 'string'
          ? tags
              .split(',')
              .map((tag) => tag.trim())
              .filter(Boolean)
          : Array.isArray(tags)
          ? tags
          : [],
    });

    const savedIdea = await newIdea.save();
    res.status(201).json(savedIdea);
  } catch (err) {
    console.log(err);
    next(err);
  }
});

// @route         DELETE /api/ideas/:id
// @description   delete idea
// @access        private
router.delete('/:id', async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      res.status(404);
      throw new Error('Idea Not Found');
    }

    const { title, summary, description, tags } = req.body;

    if (
      !title?.trim() ||
      !summary?.trim() ||
      !description?.trim() ||
      !tags?.trim()
    ) {
      res.status(404);
      throw new Error('All Fields are required ');
    }

    const updatedIdea = await Idea.findByIdAndUpdate(
      id,
      {
        title,
        summary,
        description,
        tags: Array.isArray(tags) ? tags : tags.split(',').map((t) => t.trim()),
      },
      {
        new: true,
        runValidators: true,
      }
    );

    if (!updatedIdea) {
      res.status(404);
      throw new Error('Idea not found');
    }
  } catch (err) {
    console.log(err);
    next(err);
  }
});

// @route         PUT /api/ideas/:id
// @description   update idea
// @access        private
router.put('/:id', async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      res.status = 404;
      throw new Error('Idea Not Found');
    }

    const idea = await Idea.findByIdAndUpdate(req.params.id, {});

    if (!idea) {
      res.status = 404;
      throw new Error('Idea Not Found');
    }

    res.status(200).json({
      message: 'Idea deleted successfully',
    });
  } catch (err) {
    console.log(err);
    next(err);
  }
});

export default router;
