# TypeScript-এর গুরুত্বপূর্ণ ধারণা: ইন্টারফেস, টাইপ, ইউনিয়ন ও ইন্টারসেকশন

এই ফাইলটিতে TypeScript-এর দুটি মৌলিক ধারণা—ইন্টারফেস বনাম টাইপ এবং ইউনিয়ন ও ইন্টারসেকশন টাইপস—খুব সহজ বাংলায় আলোচনা করা হয়েছে।

---

## 1. ইন্টারফেস (Interface) এবং টাইপ (Type)-এর মধ্যে পার্থক্য

TypeScript-এ ডেটার কাঠামো (structure) সংজ্ঞায়িত করার জন্য `interface` এবং `type` দুটোই ব্যবহৃত হয়, কিন্তু তাদের ব্যবহারের ক্ষেত্রে কিছু বিশেষ দিক রয়েছে।

| বৈশিষ্ট্য                        | ইন্টারফেস (`interface`)                                                                                                                | টাইপ (`type`)                                                    |
| :------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------- | :--------------------------------------------------------------- | --------------------------------------------------------------------------------- |
| **বর্ধন (Extension)**            | অন্য ইন্টারফেস বা ক্লাসকে `extends` কী-ওয়ার্ড ব্যবহার করে বাড়ানো যায়।                                                               | `&` (Intersection) ব্যবহার করে অন্য টাইপকে অন্তর্ভুক্ত করা যায়। |
| **সংযোজন (Declaration Merging)** | একই নামের একাধিক ইন্টারফেস ঘোষণা করলে TypeScript সেগুলোকে স্বয়ংক্রিয়ভাবে **একত্রিত** করে দেয়। (লাইব্রেরি ব্যবহারের জন্য খুব উপযোগী) | একই নামের একাধিক টাইপ ঘোষণা করা **যায় না**।                     |
| **নমনীয়তা (Flexibility)**       | প্রধানত অবজেক্টের কাঠামো বা ক্লাসের চুক্তি তৈরির জন্য ব্যবহৃত হয়।                                                                     | অবজেক্টের কাঠামো ছাড়াও **ইউনিয়ন** (`                            | `), **ইন্টারসেকশন** (`&`), এবং প্রিমিটিভ টাইপের নতুন নাম দিতে পারে (বেশি নমনীয়)। |

### উদাহরণ

```typescript
// Interface Example (Merging supported)
interface Config {
   path: string;
}

// পরে এটিকে বাড়ানো হলো - স্বয়ংক্রিয়ভাবে যুক্ত হবে
interface Config {
   timeout: number;
}

const myConfig: Config = {
   path: "/data",
   timeout: 5000, // দুটি ইন্টারফেসের বৈশিষ্ট্যই এখানে প্রয়োজন
};

// Type Example (More capabilities)
type ID = string | number; // ইউনিয়ন টাইপ
type User = { name: string; age: number }; // অবজেক্টের গঠন
```

---

## 2. ইউনিয়ন (Union) এবং ইন্টারসেকশন (Intersection) টাইপস

এগুলো TypeScript-এ টাইপকে একত্রিত করার দুটি ভিন্ন পদ্ধতি।

### a. ইউনিয়ন টাইপ (Union Type) - (`|`)

-  **সংজ্ঞা:** যখন একটি ভেরিয়েবল **একাধিক টাইপের মধ্যে যেকোনো একটি** হতে পারে।
-  **লজিক:** "অথবা" (`OR`) লজিক।

<!-- end list -->

```typescript
type Status = "active" | "inactive" | "pending";
type Result = string | number | boolean;

function handleResult(data: Result) {
   // data হয় string, না হয় number, না হয় boolean হবে
   console.log(typeof data);
}

handleResult("Success"); // ঠিক
handleResult(200); // ঠিক
```

### b. ইন্টারসেকশন টাইপ (Intersection Type) - (`&`)

-  **সংজ্ঞা:** যখন একটি অবজেক্টে **একাধিক টাইপের সমস্ত বৈশিষ্ট্য** থাকতে হবে। এটি একাধিক টাইপকে একত্রিত করে একটি নতুন টাইপ তৈরি করে।
-  **লজিক:** "এবং" (`AND`) লজিক।

<!-- end list -->

```typescript
type Person = {
   name: string;
   age: number;
};

type Contact = {
   email: string;
   phone: string;
};

// FullProfile টাইপে Person এবং Contact-এর সমস্ত বৈশিষ্ট্য প্রয়োজন
type FullProfile = Person & Contact;

const userProfile: FullProfile = {
   name: "Karim",
   age: 25,
   email: "k@example.com",
   phone: "01XXXXXXXXXX",
};
```
