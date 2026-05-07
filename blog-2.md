# Reusable Code With Generic

## Introduction:
If we write a function to handle specific data (like a User object), it isn't reusable for a Product object. If we use the any type to make the function accept both, we completely destroy our type safety and open the door to runtime crashes. Generics solve this problem. They allow us to create components, functions, and interfaces that can work over a variety of types rather than a single one, effectively letting us pass types as parameters just like we pass values.

Because of generics, we can use the same function, object to store different Types when passing to different instances. 

For Example: 
```tsx
// here we created a generic type what will take Array of any type
type GenericArray<T> = Array<T>;
// we used same generic type to store string, number, boolean and object values
const friends: GenericArray<string> = ["Mr. X", "Mr. Y", "Mr. Z"];
const rollNumbers: GenericArray<number> = [4, 7, 11];
const isEligibleList: GenericArray<boolean> = [true, false, true];
const userList: GenericArray<User> = [
  {
    name: "Mr. X",
    age: 22,
  },
  {
    name: "Mr. Y",
    age: 25,
  },
];
```
Not only that, we can also use generics in function and send objects with different property.

```tsx
const addToCourse = <T>(studentInfo:T) => {
  return {
    course: "Next Level",
    ...studentInfo
  }
}

const student1 = {
  name: 'Ruhan',
  roll: 12,
  hasGPA: true
}
const student2 = {
  name: 'Tanvir',
  id: 22104006,
  hasIphone: true
}
const student3 = {
  hasIphone: true,
  isHated: true,
  isChamcha: true
}

const result1 = addToCourse(student1)
const result2 = addToCourse(student2)
const result3 = addToCourse(student3)
```

## Conclusion: 
Generics are the definitive tool for scaling a TypeScript codebase. They give us the ultimate flexibility of the any type without sacrificing a single drop of strict type safety. By turning types into parameters, Generics empowers us to build highly abstract, reusable logic and data structures that adapt flawlessly to whatever data we feed them.