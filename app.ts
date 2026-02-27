import _ from 'lodash';
import { z } from 'zod';
import fs from 'node:fs';

// const numbers = [1, 2, 3, 4, 5, 6];

// console.log(numbers);

// // split that into multiple arrays

// const chunkedArray = _.chunk(numbers, 2);
// console.log(chunkedArray);

const dataSchema = z.number();

const content = fs.readFileSync('data.json');
console.log(content);

const parsedData = dataSchema.parse(content);
