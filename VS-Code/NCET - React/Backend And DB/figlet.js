import figlet from "figlet";
import chalk from "chalk";

figlet('Nishanth', {font : 'Train'} ,function(err , data){
    if(err){
        console.log("Something error");
        return;
    }
    let i = 0;
    const colors = ['red', 'yellow', 'green', 'cyan', 'blue', 'magenta', 'white', 'redBright', 'greenBright', 'yellowBright', 'blueBright', 'magentaBright', 'cyanBright', 'whiteBright'];
    setInterval(() => {
        console.clear();
        const colored = data.split('').map((char, idx) => chalk[colors[(i + idx) % colors.length]](char)).join('');
        console.log(colored);
        i++;
    },150);
});

