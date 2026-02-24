let str = "Hello world welcome to JavaScript";

let count = 0;
let inWord = false;

for (let i = 0; str[i] !== undefined; i++) {

    if (str[i] !== " " && inWord === false) {
        count++;
        inWord = true; 
    }

    if (str[i] === " ") {
        inWord = false;
    }
}

console.log("Number of words:", count);


//-----------------------------------------------------------------

// //👉 ही आपली string आहे
// let str = "JavaScript is very easy to learn";
// //👉 count = एकूण शब्द मोजण्यासाठी
// let count = 0;
// // 👉 inWord सांगतो की
// // आपण सध्या word च्या आत आहोत की नाही
// // false → word सुरू नाही
// // true → word चालू आहे
// let inWord = false;

// //👉 string मधील प्रत्येक character एक-एक करून तपासतो
// //👉 undefined येईपर्यंत loop चालतो (म्हणजे string संपेपर्यंत)
// for (let i = 0; str[i] !== undefined; i++) {
// // याचा अर्थ:
// // सध्याचा character space नाही
// // आणि आपण अजून कोणत्याही word मध्ये नाही
// // 📌 म्हणजेच:
// // 👉 नवीन शब्द सुरू झाला
// // 👉 म्हणून:
//     if (str[i] !== ' ' && inWord === false) {
//         count++;   // शब्द वाढवतो
//         inWord = true;  //आपण आता word मध्ये आहोत
//     }

// // याचा अर्थ:
// // space आला
// // 👉 म्हणजे:
// // word संपला
// // पुढचा non-space आला की नवीन word सुरू होईल
// // 👉 म्हणून: inWord = false;
    
//     else if (str[i] === ' ') {
//         inWord = false;
//     }
// }

// console.log("Number of words:", count);
