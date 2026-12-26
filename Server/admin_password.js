
import bcrypt from 'bcrypt';
import readline from 'node:readline';
import db from './config/db.js';

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function ask(question, hidden = false) {
  return new Promise(resolve => {
    if (hidden) {
      process.stdout.write(question);

      let password = '';

      const onData = char => {
        char = char.toString();

        if (char === '\r' || char === '\n') {
          process.stdin.removeListener('data', onData);
          process.stdin.pause();
          process.stdout.write('\n');
          resolve(password);
        } else if (char === '\u0003') {
          process.exit();
        } else if (char === '\u007f' || char === '\b') {
          password = password.slice(0, -1);
        } else {
          password += char;
        }
      };

      process.stdin.resume();
      process.stdin.setEncoding('utf8');
      process.stdin.on('data', onData);
    } else {
      rl.question(question, resolve);
    }
  });
}

async function updatePassword() {
  try {
    const username = await ask('Admin username: ');
    const password = await ask('New admin password: ', true);

    if (password.length < 12) {
      throw new Error('Password must contain at least 12 characters.');
    }

    const hash = await bcrypt.hash(password, 12);

    const [result] = await db.execute(
      'UPDATE admins SET password_hash = ? WHERE username = ?',
      [hash, username]
    );

    if (result.affectedRows === 0) {
      console.log('Admin username not found.');
    } else {
      console.log('Admin password updated successfully!');
    }

  } catch (error) {
    console.error('Error:', error.message);
  } finally {
    rl.close();
    await db.end();
  }
}

updatePassword();
