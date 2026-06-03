type StudentUniqueInfo = {
  hasCar: boolean;
  hasPhone: boolean;
};

type BaseStudent = {
  id: number;
  name: string;
  studentUniqueInfo: StudentUniqueInfo;
};

const addStudentToDatabase = <T extends BaseStudent>(
  studentInfo: T
) => {
  return {
    course: "Computer Science",
    ...studentInfo,
  };
};

const student1 = addStudentToDatabase({
  id: 1,
  name: "John Doe",
  age: 22,
  grade: "A",
  studentUniqueInfo: {
    hasCar: false,
    hasPhone: true,
  },
});

const student2 = addStudentToDatabase({
  id: 2,
  name: "Jane Smith",
  age: 21,
  grade: "B",
  studentUniqueInfo: {
    hasCar: true,
    hasPhone: true,
  },
});

const newStudent = addStudentToDatabase({
  id: 123,
  name: "Mehadi",
  headphone: "Sony WH-1000XM4",
  studentUniqueInfo: {
    hasCar: true,
    hasPhone: true,
  },
});

console.log(student1);
console.log(student2);
console.log(newStudent);