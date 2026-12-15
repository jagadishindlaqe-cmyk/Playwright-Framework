let str: string="Automation jagadish";
let result= str.split(' ').map(word=>word.split('').reverse().join('')).join(' ');
console.log(result);