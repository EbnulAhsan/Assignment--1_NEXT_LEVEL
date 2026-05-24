Introduction:
    In large ts projects interfaces can have many properties but sometimes we only need a few properties . 
    Instead of writing new interfaces again and again TS gives us Pick and Omit.

    user interface code:
    interface User {
    id: number;
    name: string;
    email: string;
    password: string;
    role: string;
   }

   in this case a profile only needs name and email but a public API  should not expose any kind of password.in here we can use pick that allow only specific properties form an interface. 

  **using pick**
   interface User {
   id: number;
   name: string;
   email: string;
   password: string;
   role: string;
   }
   type UserProfile = Pick<User, "name" | "email">;

in here no duplicate code is needed at all.

  **using omit**
  omit removes unwanted properties from an interface.

  <!-- code  -->
  type PublicUser = Omit<User, "password">;

  in here PublicUser contains everythign except password.


DRY code----
   it means “Don’t Repeat Yourself.”

   Pick and Omit help maintain DRY code because:
   1. Interfaces are defined only once.
   2. Changes automatically update everywhere.
   3. Code becomes easier to maintain.
   4. fewer mistakes.


Conclusion:
     Pick and Omit help create smaller versions of big TypeScript interfaces without rewriting the same properties.
     They reduce duplicate code, make maintenance easie and keep the project clean.

  In bigger projects they also save time and help avoid mistakes.















