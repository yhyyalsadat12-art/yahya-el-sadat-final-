// عمل الطالب يحيى السادات
// كلاس الطالب

class Student {
  #grades;
  #attendance;

  constructor(name, grades, attendance) {
    this.name = name;
    this.grades = grades;
    this.attendance = attendance;
  }

  // هنا بحمي الدرجات
  set grades(val) {
    for (let g of val) {
      if (g == "" || g == null || isNaN(g) || g < 0 || g > 100) {
        throw new Error("الدرجة لازم تكون من 0 ل 100");
      }
    }
    this.#grades = val.map(Number);
  }

  get grades() {
    return this.#grades;
  }

  // هنا بحمي الحضور
  set attendance(val) {
    if (val == "" || isNaN(val) || val < 0 || val > 100) {
      throw new Error("الحضور لازم يكون من 0 ل 100");
    }
    this.#attendance = Number(val);
  }

  get attendance() {
    return this.#attendance;
  }

  // بحسب المتوسط
  calcAvg() {
    let sum = this.#grades.reduce((a, b) => a + b, 0);
    return sum / this.#grades.length;
  }
}

let students = [];

let addBtn = document.getElementById("addBtn");
let raafaBtn = document.getElementById("raafaBtn");
let errorBox = document.getElementById("errorBox");

addBtn.onclick = function () {
  try {
    let name = document.getElementById("name").value.trim();

    if (name == "") {
      throw new Error("اكتب اسم الطالب الاول");
    }

    let d1 = document.getElementById("deg1").value;
    let d2 = document.getElementById("deg2").value;
    let d3 = document.getElementById("deg3").value;
    let att = document.getElementById("attend").value;

    let s = new Student(name, [d1, d2, d3], att);
    students.push(s);

    errorBox.textContent = "";

    // بعرض الطلاب
    let html = "";
    for (let st of students) {
      html += `<div>${st.name} - المتوسط: ${st.calcAvg().toFixed(2)}</div>`;
    }
    document.getElementById("studentsListDiv").innerHTML = html;

    // بفضي الحقول
    document.getElementById("name").value = "";
    document.getElementById("deg1").value = "";
    document.getElementById("deg2").value = "";
    document.getElementById("deg3").value = "";
    document.getElementById("attend").value = "";

  } catch (err) {
    errorBox.textContent = err.message;
  }
};

raafaBtn.onclick = function () {
  // بجيب الطلاب اللي متوسطهم من 40 ل 49
  let needHelp = students.filter((st) => st.calcAvg() >= 40 && st.calcAvg() <= 49);

  // بزود 5 درجات
  let newAvg = needHelp.map((st) => st.calcAvg() + 5);

  // بحسب المتوسط العام
  let total = newAvg.reduce((a, b) => a + b, 0);
  let general = 0;
  if (needHelp.length != 0) {
    general = total / needHelp.length;
  }

  document.getElementById("reportDiv").innerHTML = `
    <p>عدد الطلاب المتعثرين: ${needHelp.length}</p>
    <p>اسمائهم: ${needHelp.length == 0 ? "مفيش حد" : needHelp.map((st) => st.name).join(" - ")}</p>
    <p>المتوسط العام بعد الرأفة: ${general.toFixed(2)}</p>
  `;
};
