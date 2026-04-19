// 1. Reverse a String
function reverseString(s: string): string {
    return s.split("").reverse().join("");
}

// 2. FizzBuzz
function fizzBuzz(n: number): string[] {
    const result: string[] = [];

    for (let i = 1; i <= n; i++) {
        if (i % 3 === 0 && i % 5 === 0) {
            result.push("FizzBuzz");
        } else if (i % 3 === 0) {
            result.push("Fizz");
        } else if (i % 5 === 0) {
            result.push("Buzz");
        } else {
            result.push(i.toString());
        }
    }

    return result;
}

// 3. Find the Largest Number in an Array
function findLargest(numbers: number[]): number {
    let max = numbers[0];

    for (let i = 1; i < numbers.length; i++) {
        if (numbers[i] > max) {
            max = numbers[i];
        }
    }

    return max;
}

// 4. Check for Palindrome
function isPalindrome(s: string): boolean {
    const cleaned = s.toLowerCase().replace(/[^a-z0-9]/g, "");
    const reversed = cleaned.split("").reverse().join("");
    return cleaned === reversed;
}

// 5. Sum of Array Elements
function sumArray(numbers: number[]): number {
    let sum = 0;

    for (let num of numbers) {
        sum += num;
    }

    return sum;
}

// 6. Count Vowels
function countVowels(s: string): number {
    const vowels = new Set(["a", "e", "i", "o", "u"]);
    let count = 0;

    for (let ch of s.toLowerCase()) {
        if (vowels.has(ch)) {
            count++;
        }
    }

    return count;
}

// 7. Factorial Calculation
function factorial(n: number): number {
    let result = 1;

    for (let i = 1; i <= n; i++) {
        result *= i;
    }

    return result;
}

// 8. Even Numbers from List
function getEvenNumbers(numbers: number[]): number[] {
    return numbers.filter((num) => num % 2 === 0);
}

// 9. Fibonacci Sequence
function fibonacci(n: number): number[] {
    if (n === 1) return [0];

    const result: number[] = [0, 1];

    while (result.length < n) {
        const last = result[result.length - 1];
        const secondLast = result[result.length - 2];
        result.push(last + secondLast);
    }

    return result;
}

// 10. Find the Minimum in an Array
function findMinimum(numbers: number[]): number {
    let min = numbers[0];

    for (let i = 1; i < numbers.length; i++) {
        if (numbers[i] < min) {
            min = numbers[i];
        }
    }

    return min;
}

// 11. Multiplication Table
function multiplicationTable(n: number): string[] {
    const result: string[] = [];

    for (let i = 1; i <= 10; i++) {
        result.push(`${n} x ${i} = ${n * i}`);
    }

    return result;
}

// 12. Check Prime Number
function isPrime(n: number): boolean {
    if (n <= 1) return false;
    if (n === 2) return true;

    for (let i = 2; i <= Math.sqrt(n); i++) {
        if (n % i === 0) return false;
    }

    return true;
}

// 13. Remove Duplicates from a List (Preserve Order)
function removeDuplicates(numbers: number[]): number[] {
    const seen = new Set<number>();
    const result: number[] = [];

    for (let num of numbers) {
        if (!seen.has(num)) {
            seen.add(num);
            result.push(num);
        }
    }

    return result;
}

// 14. Convert Celsius to Fahrenheit
function celsiusToFahrenheit(celsius: number): number {
    return (celsius * 9) / 5 + 32;
}

// 15. Count Occurrences of a Character
function countCharacter(s: string, c: string): number {
    let count = 0;

    for (let ch of s) {
        if (ch === c) {
            count++;
        }
    }

    return count;
}