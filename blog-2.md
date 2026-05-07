✅ How Generics Help in TypeScript

✔️ Introduction  
Generics help us write reusable and type-safe code.

✔️ Problem without Generics  
We need separate functions for different types.

function getString(value: string): string {
return value;
}
function getNumber(value: number): number {
return value;
}

This causes duplicate code.
✔️ Using Generics
One function works for all types.

function identity<T>(value: T): T {
return value;
}
identity<string>("Hello");
identity<number>(100);

✔️ Conclusion
Generics reduce duplicate code and make TypeScript code reusable and safe.
