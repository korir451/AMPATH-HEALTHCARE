const BlogPost = require('../models/BlogPost');

exports.getPosts = async (req, res, next) => {
  try {
    const posts = await BlogPost.find().sort({ publishedAt: -1 });
    res.json({ posts });
  } catch (error) {
    next(error);
  }
};

exports.createPost = async (req, res, next) => {
  try {
    const { title, summary, content, category, author } = req.body;
    if (!title || !summary || !category) {
      return res.status(400).json({ message: 'Title, summary, and category are required.' });
    }

    const post = await BlogPost.create({ title, summary, content, category, author });
    res.status(201).json({ post });
  } catch (error) {
    next(error);
  }
};
