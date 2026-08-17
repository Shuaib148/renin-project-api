import cron from 'node-cron';
import { Op } from 'sequelize';
import Booking from '../models/Booking.model.js';
import User from '../models/User.model.js';
import { sendBookingReminder } from '../services/email.service.js';

// Send booking reminders daily at 9 AM
cron.schedule('0 9 * * *', async () => {
  console.log('Running booking reminder task...');
  
  try {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    tomorrow.setHours(0, 0, 0, 0);

    const dayAfterTomorrow = new Date(tomorrow);
    dayAfterTomorrow.setDate(dayAfterTomorrow.getDate() + 1);

    // Find bookings for tomorrow that haven't received reminder
    const bookings = await Booking.findAll({
      where: {
        bookingDate: {
          [Op.gte]: tomorrow,
          [Op.lt]: dayAfterTomorrow,
        },
        status: ['confirmed', 'pending'],
        reminderSent: false,
      },
      include: [{ model: User, as: 'user' }],
    });

    console.log(`Found ${bookings.length} bookings to remind`);

    // Send reminders
    for (const booking of bookings) {
      try {
        await sendBookingReminder(booking, booking.user);
        await booking.update({
          reminderSent: true,
          reminderSentAt: new Date(),
        });
        console.log(`Reminder sent for booking ${booking.bookingNumber}`);
      } catch (error) {
        console.error(`Error sending reminder for booking ${booking.bookingNumber}:`, error);
      }
    }

    console.log('Booking reminder task completed');
  } catch (error) {
    console.error('Error in booking reminder task:', error);
  }
});

console.log('✅ Scheduled tasks initialized');
