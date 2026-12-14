
// 1. Interface
interface Student {
  id: number;
  name: string;
  age: number;
  className: string;
}

// 2. Enum
enum StudentStatus {
  ACTIVE = "ACTIVE",
  INACTIVE = "INACTIVE",
  GRADUATED = "GRADUATED"
}

// 3. Class
class StudentManager {
  display(student: Student): void {
    console.log(student);
  }
}

// 4. Async/Await
async function getStudent(): Promise<Student> {
  const student: Student = {
    id: 1,
    name: "Sudha",
    age: 15,
    className: "10"
  };

  return await Promise.resolve(student);
}

// Testing
const manager = new StudentManager();

manager.display({
  id: 1,
  name: "Sudha",
  age: 15,
  className: "10"
});

console.log(StudentStatus.ACTIVE);

getStudent().then(data => console.log(data));
