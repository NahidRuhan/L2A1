# `any` vs `unknown`

## Introduction:

While working in a project we often get our data from API in JSON format. Most of the times we don't know what type of data we are handling. When the data is large, we can't read the data individually to know their type. Typescript gives us 2 way to define unknown data: `any` and `unknown`
Between them, `unknown` is considered the safer choice to handle data

When we type a variable as `any`, we are explicitly telling the TypeScript compiler to stop checking that specific piece of code. It completely disables static analysis for that variable.
It is called a `type safety hole` because it creates a blind spot in our codebase where runtime errors can happen.

```tsx
// we set a variable as any so TypeScript doesn't check for data type
let myData: any = 10;

//we are using string method in number type
myData.toUpperCase();

```
**Output:** 
```bash
myData.toUpperCase();
       ^

TypeError: myData.toUpperCase is not a function
```
If we had set the type to `unknown` typescript wouldn'tve let us use `toUpperCase()` method untill we type narrow it:

```tsx
let myData: unknown = 10;
if (typeof myData === "string") {
    console.log(myData.toUpperCase()); 
} else if (typeof myData === "number") {
    console.log(myData); 
}
```


## Conclusion:

Setting type as `any` is same as writing the code is javascript. It defeats the purpose of typescript. It won't show error before runtime. On the other hand, `unknown` helps find error before runtime

# Type Narrowing

## Introduction:
While handling data from an API, it can be any type. Type narrowing helps us figuring out what type of data it is so that we can use appropriate methods to avoid runtime error.

There are several ways to type narrow

1. **`typeof`:** It is ideal for primitive values like string, number, boolean etc. It checks the type of a variable

```tsx
const name: string = 'Ruhan'
console.log(typeof name)
```
**Output:**
```bash
string
```
2. **`in` operator :** When dealing with complex objects or differing interfaces, the in operator becomes incredibly useful. It allows us to narrow down a type by checking if a specific, unique property exists within the object.
```tsx
type TextDoc = {
    text: string;
}

type ImageDoc = {
    url: string
}

type Mixed = TextDoc | ImageDoc

const printDoc = ( doc: Mixed) => {
    if("text" in doc) return doc.text
    else return doc.url
}
```

## Conclusion:

Type narrowing is the bridge between dynamic JavaScript logic and strict TypeScript safety. Instead of relying on the dangerous `any` type or forcefully casting types with `as`, narrowing allows us to write natural, defensive JavaScript code. As we write `if` statements and checks, TypeScript follows along, automatically refining our types and ensuring our application remains completely type-safe and crash-resistant.