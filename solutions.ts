// Problem 1 
const filterEvenNumbers = (arr: number[]): number[] => {
    return arr.filter((num) => num % 2 === 0);
};

// Problem 2
const reverseString = (param: string) : string => {
    return param.split("").reverse().join("")
}

// Problem 3
type StringOrNumber = string | number
const checkType = (param : StringOrNumber): string => {
    if(typeof param === 'string') return "String"
    else return "Number"
}

// Problem 4
const getProperty = <T> (obj: T, key: keyof T) => obj[key]

// Problem 5
interface Book {
    title: string;
    author: string;
    publishedYear: number;
}
const toggleReadStatus = (book:Book) => {
    return {...book, isRead:true}
}

// Problem 6
class Person {
    constructor(public name: string, public age: number){}
}
class Student extends Person {
    constructor(name: string, age: number, public grade: string){
        super(name,age)
    }
    getDetails(){
        return `Name: ${this.name}, Age: ${this.age}, Grade: ${this.grade}`
    }
}

// Problem 7
const getIntersection = (param1 : number[], param2 : number[]): number[] => {
    return param1.filter(item => param2.includes(item));
}