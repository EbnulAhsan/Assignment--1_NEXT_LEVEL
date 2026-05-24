//problem-1

function filterEvenNumbers(arr: number[]): number[] {
    let evenNumbers: number[] = []

    for (let i = 0; i < arr.length; i++) {

        if (arr[i] % 2 === 0) {
            evenNumbers.push(arr[i])
        }

    }
    return evenNumbers;
}



//problem-2

function reverseString(str: string): string {
    let result = ""

    for (let i = str.length - 1; i >= 0;
        i--) {
        result += str[i]
    }

    return result;

}


// problem-3

type StringOrNumber = string | number

function checkType(value: StringOrNumber): string {
    if (typeof value === "string") {
        return "string"
    } else if (typeof value === "number") {
        return "number"
    }
    return "Unknown"
}


//problem - 4

function getProperty<T, Q extends keyof T>(obj: T, key: Q): T[Q] {

    return obj[key]

}

const user = { id: 1, name: "John Doe", age: 21 };


// problem - 5

interface Book {
    title: string
    author: string
    publishedYear: number
}


function toggleReadStatus(book: Book): Book & { isRead: boolean } {
    return {
        ...book,
        isRead: true
    }
}

const myBook: Book = {
    title: 'TypeScript Guide',
    author: "John Doe",
    publishedYear: 2024
}

//problem-6


class Person {
    name: string
    age: number

    constructor(name: string, age: number) {
        this.name = name
        this.age = age
    }
}


class Student extends Person {
    grade: string

    constructor(name: string, age: number, grade: string) {
        super(name, age)
        this.grade = grade
    }


    getDetails() {
        return `Name: ${this.name}, Age: ${this.age}, Grade: ${this.grade}`;

    }



}

const student = new Student("Alice", 20, "A");


//problem- 7

function getIntersection(arr1: number[], arr2: number[]): number[] {
    return arr1.filter((value) => arr2.includes(value))
}


