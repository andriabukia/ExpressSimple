const express = require('express');
const mongoose = require('mongoose');

/**
 * Picks only allowed keys whose values are defined in the source object.
 */
function pickAllowedFields(source, allowedFields) {
  const result = {};
  for (const field of allowedFields) {
    if (source[field] !== undefined) {
      result[field] = source[field];
    }
  }
  return result;
}

/**
 * Maps Mongoose validation/cast/duplicate errors to 4xx responses and logs unexpected failures.
 */
function handleDatabaseError(res, error, action) {
  if (error instanceof mongoose.Error.ValidationError || error instanceof mongoose.Error.CastError) {
    return res.status(400).json({ message: error.message });
  }

  if (error && error.code === 11000) {
    return res.status(409).json({ message: error.message });
  }

  console.error(`Failed to ${action}:`, error.message);
  return res.status(500).json({ message: `Failed to ${action}` });
}

/**
 * Builds an Express router providing GET, POST, PUT, PATCH, and DELETE handlers
 * backed by a Mongoose model.
 */
function createCrudRouter({ model, resourceName, pluralName, allowedFields, populateFields = [] }) {
  const router = express.Router();
  const label = resourceName.charAt(0).toUpperCase() + resourceName.slice(1);

  const applyPopulate = (query, shouldPopulate) => {
    if (!shouldPopulate || populateFields.length === 0) {
      return query;
    }
    return query.populate(populateFields);
  };

  router.get('/', async (req, res) => {
    try {
      const shouldPopulate = req.query.populate === 'true';
      const items = await applyPopulate(model.find(), shouldPopulate);
      return res.status(200).json({ [pluralName]: items });
    } catch (error) {
      return handleDatabaseError(res, error, `fetch ${pluralName}`);
    }
  });

  router.get('/:id', async (req, res) => {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: `Invalid ${resourceName} id` });
    }

    try {
      const shouldPopulate = req.query.populate === 'true';
      const item = await applyPopulate(model.findById(req.params.id), shouldPopulate);
      if (!item) {
        return res.status(404).json({ message: `${label} not found` });
      }
      return res.status(200).json({ [resourceName]: item });
    } catch (error) {
      return handleDatabaseError(res, error, `fetch ${resourceName}`);
    }
  });

  router.post('/', async (req, res) => {
    const payload = pickAllowedFields(req.body || {}, allowedFields);

    try {
      const created = await model.create(payload);
      return res.status(201).json({ [resourceName]: created });
    } catch (error) {
      return handleDatabaseError(res, error, `create ${resourceName}`);
    }
  });

  const updateHandler = async (req, res) => {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: `Invalid ${resourceName} id` });
    }

    const updates = pickAllowedFields(req.body || {}, allowedFields);
    if (Object.keys(updates).length === 0) {
      return res.status(400).json({ message: 'No valid fields provided for update' });
    }

    try {
      const updated = await model.findByIdAndUpdate(
        req.params.id,
        { $set: updates },
        { returnDocument: 'after', runValidators: true }
      );

      if (!updated) {
        return res.status(404).json({ message: `${label} not found` });
      }

      return res.status(200).json({ [resourceName]: updated });
    } catch (error) {
      return handleDatabaseError(res, error, `update ${resourceName}`);
    }
  };

  router.put('/:id', updateHandler);
  router.patch('/:id', updateHandler);

  router.delete('/:id', async (req, res) => {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: `Invalid ${resourceName} id` });
    }

    try {
      const deleted = await model.findByIdAndDelete(req.params.id);
      if (!deleted) {
        return res.status(404).json({ message: `${label} not found` });
      }

      return res.status(200).json({ [resourceName]: deleted });
    } catch (error) {
      return handleDatabaseError(res, error, `delete ${resourceName}`);
    }
  });

  return router;
}

module.exports = createCrudRouter;
