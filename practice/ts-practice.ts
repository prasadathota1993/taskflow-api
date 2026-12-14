// 1. Sum numbers in an array
function sum(numbers: number[]): number {
  return numbers.reduce((total, current) => total + current, 0);
}

console.log("Sum:", sum([10, 20, 30]));


// 2. Define User type
type User = {
  id: number;
  name: string;
};

// Find user by ID
function findUser(users: User[], id: number): User | undefined {
  return users.find((user) => user.id === id);
}

const users: User[] = [
  { id: 1, name: "Prasad" },
  { id: 2, name: "Rahul" },
  { id: 3, name: "Kiran" },
];

console.log("Found User:", findUser(users, 2));
console.log("Missing User:", findUser(users, 5));


// 3. Define Task type
type Task = {
  id: number;
  title: string;
  status: "todo" | "in_progress" | "done";
};

// Group tasks by status
function groupByStatus(
  tasks: Task[]
): Record<"todo" | "in_progress" | "done", Task[]> {
  return {
    todo: tasks.filter((task) => task.status === "todo"),
    in_progress: tasks.filter((task) => task.status === "in_progress"),
    done: tasks.filter((task) => task.status === "done"),
  };
}

const tasks: Task[] = [
  { id: 1, title: "Learn TypeScript", status: "todo" },
  { id: 2, title: "Create API", status: "in_progress" },
  { id: 3, title: "Learn Git", status: "done" },
  { id: 4, title: "Build backend", status: "todo" },
];

console.log("Grouped Tasks:", groupByStatus(tasks));


// 4. Wait function using Promise and setTimeout
function wait(ms: number): Promise<void> {
  return new Promise((resolve) => {
    setTimeout(resolve, ms);
  });
}


// 5. Async function that waits for one second
async function run(): Promise<void> {
  await wait(1000);
  console.log("done");
}

// Execute the async function
run();
