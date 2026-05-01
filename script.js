"use strict";

let students = [];

const firstNameInput = document.querySelector("#firstName");
const lastNameInput = document.querySelector("#lastName");
const scoreInput = document.querySelector("#score");
const addScoreButton = document.querySelector("#addScore");
const clearScoresButton = document.querySelector("#clearScores");
const sortBySelect = document.querySelector("#sortBy");
const filterBySelect = document.querySelector("#filterBy");
const studentList = document.querySelector("#studentList");
const averageDisplay = document.querySelector("#average");

const addScore = () => {
  const firstName = firstNameInput.value.trim();
  const lastName = lastNameInput.value.trim();
  const score = Number(scoreInput.value);

  if (firstName === "" || lastName === "" || scoreInput.value === "") {
    alert("Please enter a first name, last name, and score.");
    return;
  }

  if (score < 0 || score > 100) {
    alert("Score must be between 0 and 100.");
    return;
  }

  students.push([firstName, lastName, score]);

  firstNameInput.value = "";
  lastNameInput.value = "";
  scoreInput.value = "";
  firstNameInput.focus();

  displayStudents();
};

const clearScores = () => {
  students = [];
  displayStudents();
};

const getFilteredStudents = () => {
  const filterValue = filterBySelect.value;

  if (filterValue === "all") {
    return [...students];
  }

  return students.filter(student => student[2] >= Number(filterValue));
};

const sortStudents = studentArray => {
  const sortValue = sortBySelect.value;

  studentArray.sort((a, b) => {
    if (sortValue === "first") {
      return a[0].localeCompare(b[0]);
    } else if (sortValue === "last") {
      return a[1].localeCompare(b[1]);
    } else if (sortValue === "score") {
      return b[2] - a[2];
    }
  });

  return studentArray;
};

const calculateAverage = studentArray => {
  if (studentArray.length === 0) {
    return 0;
  }

  const total = studentArray.reduce((sum, student) => sum + student[2], 0);
  return (total / studentArray.length).toFixed(1);
};

const displayStudents = () => {
  let displayedStudents = getFilteredStudents();
  displayedStudents = sortStudents(displayedStudents);

  studentList.innerHTML = "";

  displayedStudents.forEach(student => {
    const row = document.createElement("tr");

    row.innerHTML = `
      <td>${student[0]}</td>
      <td>${student[1]}</td>
      <td>${student[2]}</td>
    `;

    studentList.appendChild(row);
  });

  averageDisplay.textContent = calculateAverage(displayedStudents);
};

addScoreButton.addEventListener("click", addScore);
clearScoresButton.addEventListener("click", clearScores);
sortBySelect.addEventListener("change", displayStudents);
filterBySelect.addEventListener("change", displayStudents);

displayStudents();