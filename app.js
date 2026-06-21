// npm innit (step by step press enter to skip)
// npm innit -y (automatically create)
//npm i packageName ( to install specific package from node package manager aka npm)

const _ = require('lodash');

const items = [1, [2, [3 ,[4]]]]

const newItems = _.flattenDeep(items);
console.log(newItems);
