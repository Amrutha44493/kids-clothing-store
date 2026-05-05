const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('./models/User');

mongoose.connect('mongodb+srv://financeUser:GodmiraclepryngMT@cluster0.9tzp4.mongodb.net/kidsstore?appName=Cluster0');

async function fixPassword() {
  const user = await User.findOne({ email: 'qwertyygd@gmail.com' });
  user.password = await bcrypt.hash('8767898qw', 10);
  await user.save();
  console.log('Password updated');
  mongoose.disconnect();
}

fixPassword();
