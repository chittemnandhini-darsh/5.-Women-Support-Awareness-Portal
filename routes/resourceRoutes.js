const express = require('express');
const router = express.Router();

const Resource = require('../server/models/Resource');
const authMiddleware = require('../server/middleware/authMiddleware');

// 1. GET - Get all resources (Public)
router.get('/', async (req, res) => {
    try {
        const resources = await Resource.find().sort({
            dateAdded: -1
        });

        res.status(200).json(resources);
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// 2. GET - Get one resource (Public)
router.get('/:id', async (req, res) => {
    try {
        const resource = await Resource.findById(req.params.id);

        if (!resource) {
            return res.status(404).json({
                message: 'Resource not found'
            });
        }

        res.status(200).json(resource);
    } catch (error) {
        res.status(400).json({
            message: 'Invalid resource ID'
        });
    }
});

// 3. POST - Add resource (Admin only)
router.post('/', authMiddleware, async (req, res) => {
    try {
        const newResource = new Resource(req.body);
        const savedResource = await newResource.save();

        res.status(201).json({
            message: 'Resource added successfully',
            resource: savedResource
        });
    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
});

// 4. PUT - Update resource (Admin only)
router.put('/:id', authMiddleware, async (req, res) => {
    try {
        const updatedResource =
            await Resource.findByIdAndUpdate(
                req.params.id,
                req.body,
                {
                    new: true,
                    runValidators: true
                }
            );

        if (!updatedResource) {
            return res.status(404).json({
                message: 'Resource not found'
            });
        }

        res.status(200).json({
            message: 'Resource updated successfully',
            resource: updatedResource
        });
    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
});

// 5. DELETE - Delete resource (Admin only)
router.delete('/:id', authMiddleware, async (req, res) => {
    try {
        const deletedResource =
            await Resource.findByIdAndDelete(req.params.id);

        if (!deletedResource) {
            return res.status(404).json({
                message: 'Resource not found'
            });
        }

        res.status(200).json({
            message: 'Resource deleted successfully'
        });
    } catch (error) {
        res.status(400).json({
            message: 'Invalid resource ID'
        });
    }
});

module.exports = router;