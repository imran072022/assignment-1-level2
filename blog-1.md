✅ Why `unknown` is Safer Than `any`

✔️ Introduction  
In TypeScript, `any` and `unknown` are used when we don’t know the exact type. But `unknown` is safer because it forces type checking.

✔️ What is `any`?  
`any` disables type checking.

Example:

let data: any = "Hello";
data = 10;
data = true;
data.toUpperCase();

This can crash at runtime because numbers don’t have toUpperCase().

✔️ What is unknown?
unknown does not allow direct usage without checking type.
Example:

let data: unknown = "Hello";
if (typeof data === "string") {
data.toUpperCase();
}

✔️ Conclusion
any is unsafe. unknown is safer because it forces type checking before use.
