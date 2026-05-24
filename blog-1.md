Introduction:
    TypeScript helps catch errors before running code. But when the data type is unclear, we use any or unknown.
    any is risky because it turns off type checking. TypeScript won’t warn like even if the code is wrong.On the other hand unknown is safer. It can store any value, 

    and for this unknown is better when working with uncertain data. 

When a variable is declared as any, TypeScript stops checking for errors.
   
   //code
   let data: any = 'hi'
   console.log(data.toUpperCase());
   console.log(data.notExistingMethod());

    notExistingMethod() does not exist, TypeScript will not show any error.

    in large projects ---
    1. Errors are found only during runtime.
    2.Bugs become harder to trace.
    3.Type safety is completely lost.


unknown is Safer because can also store any value, but it does not allow unsafe operations directly.

   //code--
   let value: unknown = "TypeScript";
   console.log(value.toUpperCase());

   the code is provide and error because ts does not know whether the value is string or not..

   the safe code is --
   let value: unknown = "TypeScript";
   if (typeof value === "string") {
   console.log(value.toUpperCase());
   }


so the unknown is better choice because 
   1. api responses
   2. user input 
   3. JSON data 
   

Type Narrowing------
    It means reducing a broad type into a more specific type for using checks. like - 
    1. typeof
    2. instanceof
    3. in
    4. cusotm type guards

    //code---
    function printLength(value: unknown) {
     if (typeof value === "string") {
    console.log(value.length);
    }
   }


Conclusion:
      any can hide bugs because it turns off TypeScript’s type safety.
      unknown is safer because it makes you check the value before using it. This is where type narrowing helps by confirming the actual type step by step.

So when the type is unclear unknown is usually a better choice than any. 


 

   
   




 
