let masterStudentList = [
    'student1',
    'student2',
    'student3',
    'student4',
    'student5'
]
//learning how to create a deep copy of array
let deepcopy = JSON.parse(JSON.stringify(masterStudentList));

//CRUD operations of array
deepcopy.unshift('student0');
deepcopy.push('student6');
let randomIndex = Math.floor(Math.random()*deepcopy.length);
deepcopy[randomIndex] = 'studentRandom';
deepcopy[2] = 'newStudent'; 
deepcopy.pop();
deepcopy.shift();


const student_name = prompt('enter the student name:');
const searchStudent = (student_name) => {
let result =  deepcopy.includes(student_name) ? '✅ Student Found': "❌ Student Not Found";
alert(result);
}

searchStudent(student_name);
console.log('student found at index:',deepcopy.indexOf('student4'));
console.log('total length of array:',deepcopy.length);
//printation of student:
let index = 0;
for (const element of deepcopy) {
    console.log(`index no:${index} = `,element);
    index++;    
}


