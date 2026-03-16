// Supported programming languages with Judge0 language IDs
export const languages = [
  {
    id: 71,
    name: 'Python 3',
    template: `# Write your Python code here
def main():
    print("Hello, World!")
    
    # Example: Get user input
    # name = input("Enter your name: ")
    # print(f"Hello, {name}!")
    
    # Example: Simple calculation
    a = 10
    b = 20
    print(f"Sum of {a} and {b} is {a + b}")

if __name__ == "__main__":
    main()`,
    monacoLanguage: 'python'
  },
  {
    id: 63,
    name: 'JavaScript (Node.js)',
    template: `// Write your JavaScript code here
console.log("Hello, World!");

// Example: Function
function greet(name) {
    return \`Hello, \${name}!\`;
}

console.log(greet("User"));

// Example: Array operations
const numbers = [1, 2, 3, 4, 5];
const sum = numbers.reduce((acc, curr) => acc + curr, 0);
console.log(\`Sum of numbers: \${sum}\`);`,
    monacoLanguage: 'javascript'
  },
  {
    id: 62,
    name: 'Java',
    template: `// Write your Java code here
public class Main {
    public static void main(String[] args) {
        System.out.println("Hello, World!");
        
        // Example: Simple calculation
        int a = 10;
        int b = 20;
        System.out.println("Sum of " + a + " and " + b + " is " + (a + b));
        
        // Example: Loop
        for (int i = 1; i <= 5; i++) {
            System.out.println("Count: " + i);
        }
    }
}`,
    monacoLanguage: 'java'
  },
  {
    id: 54,
    name: 'C++',
    template: `// Write your C++ code here
#include <iostream>
using namespace std;

int main() {
    cout << "Hello, World!" << endl;
    
    // Example: Simple calculation
    int a = 10;
    int b = 20;
    cout << "Sum of " << a << " and " << b << " is " << a + b << endl;
    
    // Example: Loop
    for (int i = 1; i <= 5; i++) {
        cout << "Count: " << i << endl;
    }
    
    return 0;
}`,
    monacoLanguage: 'cpp'
  },
  {
    id: 50,
    name: 'C',
    template: `// Write your C code here
#include <stdio.h>

int main() {
    printf("Hello, World!\\n");
    
    // Example: Simple calculation
    int a = 10;
    int b = 20;
    printf("Sum of %d and %d is %d\\n", a, b, a + b);
    
    // Example: Loop
    for (int i = 1; i <= 5; i++) {
        printf("Count: %d\\n", i);
    }
    
    return 0;
}`,
    monacoLanguage: 'c'
  },
  {
    id: 51,
    name: 'C#',
    template: `// Write your C# code here
using System;

class Program {
    static void Main() {
        Console.WriteLine("Hello, World!");
        
        // Example: Simple calculation
        int a = 10;
        int b = 20;
        Console.WriteLine($"Sum of {a} and {b} is {a + b}");
        
        // Example: Loop
        for (int i = 1; i <= 5; i++) {
            Console.WriteLine($"Count: {i}");
        }
    }
}`,
    monacoLanguage: 'csharp'
  },
  {
    id: 68,
    name: 'PHP',
    template: `<?php
// Write your PHP code here
echo "Hello, World!\\n";

// Example: Simple calculation
$a = 10;
$b = 20;
echo "Sum of $a and $b is " . ($a + $b) . "\\n";

// Example: Array operations
$numbers = [1, 2, 3, 4, 5];
$sum = array_sum($numbers);
echo "Sum of numbers: $sum\\n";
?>`,
    monacoLanguage: 'php'
  },
  {
    id: 72,
    name: 'Ruby',
    template: `# Write your Ruby code here
puts "Hello, World!"

# Example: Simple calculation
a = 10
b = 20
puts "Sum of #{a} and #{b} is #{a + b}"

# Example: Array operations
numbers = [1, 2, 3, 4, 5]
sum = numbers.sum
puts "Sum of numbers: #{sum}"`,
    monacoLanguage: 'ruby'
  }
];