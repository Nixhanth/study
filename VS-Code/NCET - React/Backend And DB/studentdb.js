import mongoose from 'mongoose';

mongoose.connect("mongodb://127.0.0.1:27017/studentdb")
    .then(() => console.log('MongoDB Connected'))
    .catch(err => console.log(err));

const studentSchema = new mongoose.Schema({
    name: String,
    age: Number,
    enrolled: Boolean
});

const Student = mongoose.model("student", studentSchema);   
const newStudent = new Student({
    name: "Ram",
    age: 21,
    enrolled: true
});
newStudent.save().then(() => console.log('Student Saved')).catch(err => console.log(err));
