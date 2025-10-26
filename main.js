// -----------------------------
// بيانات الطلاب: Array of Objects تحتوي كل بيانات طالب (اسم، عمر، تقدير، مادة...)
// -----------------------------
const students = [
  {
    name: "Ahmed",
    age: 17,
    grade: "A",
    subject: "Math",
    teacher: "Mr. Khaled",
    isPresent: true,
    absences: 1,
    score: 92,
  },
  {
    name: "Mahmoud",
    age: 18,
    grade: "B",
    subject: "Physics",
    teacher: "Ms. Salma",
    isPresent: true,
    absences: 2,
    score: 85,
  },
  {
    name: "Sara",
    age: 17,
    grade: "A+",
    subject: "English",
    teacher: "Mr. Tamer",
    isPresent: false,
    absences: 0,
    score: 98,
  },
  {
    name: "Omar",
    age: 16,
    grade: "C",
    subject: "History",
    teacher: "Mrs. Dina",
    isPresent: false,
    absences: 4,
    score: 67,
  },
  {
    name: "Nour",
    age: 17,
    grade: "B+",
    subject: "Biology",
    teacher: "Mr. Yasser",
    isPresent: true,
    absences: 1,
    score: 89,
  },
  {
    name: "Youssef",
    age: 18,
    grade: "A-",
    subject: "Chemistry",
    teacher: "Ms. Fatma",
    isPresent: true,
    absences: 0,
    score: 91,
  },
  {
    name: "Hala",
    age: 16,
    grade: "C+",
    subject: "Geography",
    teacher: "Mr. Ahmed",
    isPresent: false,
    absences: 3,
    score: 72,
  }
];

// -----------------------------
// حساب الإحصائيات (عدد الغائبين وعدد المتفوقين)
// يتم عن طريق while loop على كامل المصفوفة
// -----------------------------
let i = 0;
let absencesnumber = 0;     // عداد للغائبين
let topStudentsnumber = 0;  // عداد للمتفوقين

while (i < students.length) {
  // إذا الطالب غايب زود عداد الغياب
  if (!students[i].isPresent) {
    absencesnumber++;
  }
  // إذا الطالب متفوق (درجته فوق أو يساوي 90) زود عداد المتفوقين
  if (students[i].score >= 90) {
    topStudentsnumber++;
  }
  i++;
}

// طباعة الإحصائيات في العنصر المناسب أعلى الصفحة
document.getElementById("stats").innerHTML = `
  <span class="students-top">الطلاب المتفوقين: ${topStudentsnumber}</span>
  <span class="students-absent">الطلاب الغائبين: ${absencesnumber}</span>
`;

// -----------------------------
// رسم كروت الطلاب وظهورها مرتبة في الصفحة
// يتم استخدام Template Literals لإخراج جميع بيانات الطالب داخل HTML
// يتم تصنيف كل كارت وشكله بناءً على الشروط المطلوبة
// -----------------------------
let out = "";
for (const student of students){
  out += `
    <div class="student-card">
      <!-- اسم الطالب -->
      <div class="name"><b>${student.name}</b></div>
      <!-- العمر -->
      <div class="row">
        <span>العمر:</span> <span>${student.age}</span>
      </div>
      <!-- المادة -->
      <div class="row">
        <span>المادة:</span> <span>${student.subject}</span>
      </div>
      <!-- المعلم -->
      <div class="row">
        <span>المعلم:</span> <span>${student.teacher}</span>
      </div>
      <!-- التقدير -->
      <div class="row">
        <span>التقدير:</span> <span>${student.grade}</span>
      </div>
      <!-- عدد الغيابات -->
      <div class="row">
        <span>الغيابات:</span>
        <span>${student.absences}</span>
      </div>
      <!-- حالة الحضور بالألوان -->
      <div class="row">
        <span>الحضور:</span>
        <span class="${student.isPresent ? 'status-present' : 'status-absent'}">
          ${student.isPresent ? "حاضر ✅" : "غائب ❌"}
        </span>
      </div>
      <!-- النتيجة -->
      <div class="row">
        <span>النتيجة:</span>
        <span>${student.score}</span>
      </div>
      <div class="tags">
        <!-- طباعة شارة التميز/المتابعة/جديد حسب الشروط -->
        ${
          student.isPresent && student.score >= 90
            ? `<span class="tag tag-excellent">طالب متفوق 🏅</span>`
            : (!student.isPresent && student.absences > 3) || student.score < 50
              ? `<span class="tag tag-track">يحتاج متابعة ⚠️</span>`
              : `<span class="tag tag-new">طالب جديد 🆕</span>`
        }
        <!-- تصنيف التقدير عبر switch-case -->
        ${
          (() => {
            switch (student.grade) {
              case "A": return `<span class="tag tag-a">ممتاز 🥇</span>`;
              case "A+": return `<span class="tag tag-aplus">ممتاز جدًا جدًا 🎉</span>`;
              case "A-": return `<span class="tag tag-aminus">جيد جدًا 🥈</span>`;
              case "B+": return `<span class="tag tag-bplus">جيد 👍</span>`;
              case "B": return `<span class="tag tag-b">مقبول 🙂</span>`;
              case "C+": return `<span class="tag tag-cplus">تحت المتوسط ⚠️</span>`;
              case "C": return `<span class="tag tag-c">ضعيف ❌</span>`;
              default: return `<span class="tag tag-default">غير مصنف 📚</span>`;
            }
          })()
        }
      </div>
    </div>
  `;
}
// حقن الكروت بعد تجميعها في الكونتينر الخاص
document.getElementById("container").innerHTML = out;
