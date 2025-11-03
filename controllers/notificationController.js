/**
 * Notification Controller
 * Handle user notifications
 */

const asyncHandler = require('express-async-handler');
const Notification = require('../models/Notification');

/**
 * @route   GET /api/v1/notifications
 * @desc    Get user notifications
 * @access  Private
 */
const getNotifications = asyncHandler(async (req, res) => {
  const userId = req.user.id;
  const { read, limit = 50 } = req.query;

  const where = { userId };
  if (read !== undefined) {
    where.readStatus = read === 'true';
  }

  const notifications = await Notification.findAll({
    where,
    order: [['createdAt', 'DESC']],
    limit: parseInt(limit)
  });

  // Get unread count
  const unreadCount = await Notification.count({
    where: { userId, readStatus: false }
  });

  res.json({
    success: true,
    data: {
      notifications,
      unreadCount
    }
  });
});

/**
 * @route   PUT /api/v1/notifications/:id/read
 * @desc    Mark notification as read
 * @access  Private
 */
const markAsRead = asyncHandler(async (req, res, next) => {
  const { id } = req.params;
  const userId = req.user.id;

  const notification = await Notification.findOne({
    where: { id, userId }
  });

  if (!notification) {
    return next(new Error('Notification not found'));
  }

  notification.readStatus = true;
  await notification.save();

  res.json({
    success: true,
    message: 'Notification marked as read',
    data: notification
  });
});

/**
 * @route   PUT /api/v1/notifications/read-all
 * @desc    Mark all notifications as read
 * @access  Private
 */
const markAllAsRead = asyncHandler(async (req, res) => {
  const userId = req.user.id;

  await Notification.update(
    { readStatus: true },
    { where: { userId, readStatus: false } }
  );

  res.json({
    success: true,
    message: 'All notifications marked as read'
  });
});

/**
 * @route   DELETE /api/v1/notifications/:id
 * @desc    Delete a notification
 * @access  Private
 */
const deleteNotification = asyncHandler(async (req, res, next) => {
  const { id } = req.params;
  const userId = req.user.id;

  const notification = await Notification.findOne({
    where: { id, userId }
  });

  if (!notification) {
    return next(new Error('Notification not found'));
  }

  await notification.destroy();

  res.json({
    success: true,
    message: 'Notification deleted'
  });
});

module.exports = {
  getNotifications,
  markAsRead,
  markAllAsRead,
  deleteNotification
};

