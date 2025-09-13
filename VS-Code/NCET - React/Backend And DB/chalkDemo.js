import chalk from 'chalk';
import chalkAnimation from 'chalk-animation';
import gradient from 'gradient-string';
import figlet from 'figlet';
import { promisify } from 'util';

const figletAsync = promisify(figlet);

async function showBanner() {
  const msg = await figletAsync('Welcome!');
  const rainbow = gradient.rainbow.multiline(msg);
  console.log(rainbow);

  const animation = chalkAnimation.rainbow('✨ Let’s build something amazing... ✨');
  setTimeout(() => animation.stop(), 5000); // Stop after 5 seconds
}

showBanner();



const msg = `
  🌟 Welcome to the Terminal World! 🌟
  This is a colorful journey using Chalk, Figlet & Gradients!
`;

console.log(gradient.instagram.multiline(msg));


const quote = chalk.bgMagenta.white.bold(' "Code is like humor. When you have to explain it, it’s bad." ');
const border = chalk.magentaBright('─'.repeat(quote.length));

console.log(border);
console.log(quote);
console.log(border);


let i = 0;
const colors = ['red', 'yellow', 'green', 'cyan', 'blue', 'magenta'];

setInterval(() => {
  console.clear();
  const text = '✨ Rainbow Text ✨';
  const colored = text
    .split('')
    .map((char, idx) => chalk[colors[(i + idx) % colors.length]](char))
    .join('');
  console.log(colored);
  i++;
}, 150);









// import chalk from 'chalk';
// import { log } from 'console';

// log(chalk.green('Success'));
// log(chalk.red('Error'));
// log(chalk.bgRedBright('Warning...!'));
// log(chalk.bgBlueBright('Warning...!'));

// // for (let r = 0; r <= 255; r += 51) {
// //   for (let g = 0; g <= 255; g += 51) {
// //     for (let b = 0; b <= 255; b += 51) {
// //       const text = `rgb(${r},${g},${b})`;
// //       process.stdout.write(chalk.rgb(r, g, b)(text + ' ') + ' ');
// //     }
// //     log();
// //   }
// // }

// log(chalk.hex('#DEADED').underline('Hello, world!'));
// log(chalk.rgb(15, 100, 204).inverse('Hello!'));