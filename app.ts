import _ from 'lodash';
import { z } from 'zod';
import fs from 'node:fs';

// const numbers = [1, 2, 3, 4, 5, 6];

// console.log(numbers);

// // split that into multiple arrays

// const chunkedArray = _.chunk(numbers, 2);
// console.log(chunkedArray);

//---------------------------------------------------------------------------------------------------
//---------------------------------------------------------------------------------------------------
//---------------------------------------------------------------------------------------------------
//---------------------------------------------------------------------------------------------------
//------------------------------ 221. Exploring Zod As a TypeScript first Library

// const dataSchema = z.number();

// const content = fs.readFileSync('data.json');
// console.log(content);

// const parsedData = dataSchema.parse(content);

//---------------------------------------------------------------------------------------------------
//---------------------------------------------------------------------------------------------------
//---------------------------------------------------------------------------------------------------
//---------------------------------------------------------------------------------------------------
//------------------------------ 222. Diving Deeper Into Zod

// const dataSchema = z.object({
//   title: z.string(),
//   id: z.number(),
//   // values: z.array(z.string()),
//   values: z.array(z.union([z.string(), z.number()])),
// });

// const content = JSON.parse(fs.readFileSync('../data.json').toString());
// console.log(content);

// const parsedData = dataSchema.parse(content);

//---------------------------------------------------------------------------------------------------
//---------------------------------------------------------------------------------------------------
//---------------------------------------------------------------------------------------------------
//---------------------------------------------------------------------------------------------------
//------------------------------ 223. Runtime vs Compile time Types with Zod

//---1
// const dataSchema = z.object({
//   title: z.string(),
//   id: z.number(),
//   // values: z.array(z.string()),
//   values: z.array(z.union([z.string(), z.number()])),
// });

// type Data = {
//   title: string;
//   id: number;
//   values: (string | number)[];
// };

// function output(data: Data) {
//   console.log(data);
// }

// const content = JSON.parse(fs.readFileSync('../data.json').toString());
// console.log(content);

// const parsedData = dataSchema.parse(content);
// output(parsedData);

//---2
const dataSchema = z.object({
  title: z.string(),
  id: z.number(),
  // values: z.array(z.string()),
  values: z.array(z.union([z.string(), z.number()])),
});

type Data = z.infer<typeof dataSchema>;

function output(data: Data) {
  console.log(data);
}

const content = JSON.parse(fs.readFileSync('data.json').toString());
const parsedData = dataSchema.parse(content);
output(parsedData);
