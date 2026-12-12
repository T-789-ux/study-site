/*
  ============================================================
  COURSES — edit this file to add or change courses.
  ============================================================

  How to add a course:
    1. Copy the example course block at the bottom (from { to },).
    2. Paste it inside the list, before the final  ];
       and delete the // at the start of each pasted line.
    3. Change the id, title, description and lessons.
    4. For each lesson, give a title and paste a YouTube link.

  Any normal YouTube link works, for example:
    https://www.youtube.com/watch?v=VIDEO_ID
    https://youtu.be/VIDEO_ID
    https://www.youtube.com/shorts/VIDEO_ID

  Tips:
    - Keep the quote marks " " around every text.
    - Put a comma , after each lesson and each course block.
    - "category" is the subject. Courses with the same category are grouped
      together on the home page (spell it the same way each time).
    - "id" must be unique, short, with no spaces (it appears in the page link).
*/

const SITE = {
  name: "StudyHub",
  tagline: "Free video courses. No sign-up, just learn.",
};

const COURSES = [
  // ---- Dummy courses (delete or replace these with your own) ----
  {
    id: "fractions",
    title: "Fractions from Zero",
    description: "Understand what fractions are and how to work with them.",
    category: "Math",
    lessons: [
      { title: "Intro to fractions", video: "https://www.youtube.com/watch?v=7Y2UC95U1ls" },
      { title: "Equivalent fractions", video: "https://www.youtube.com/watch?v=U2ovEuEUxXQ" },
      { title: "Proper and improper fractions", video: "https://www.youtube.com/watch?v=2h8XiqSnzaU" },
      { title: "Adding and subtracting fractions", video: "https://www.youtube.com/watch?v=52ZlXsFJULI" },
    ],
  },
  {
    id: "biology-basics",
    title: "Biology Basics",
    description: "Where life came from and how cells work.",
    category: "Biology",
    lessons: [
      { title: "How did life begin?", video: "https://www.youtube.com/watch?v=qDzsNq_LokE" },
      { title: "A tour of the cell", video: "https://www.youtube.com/watch?v=jsDxw63QqK0" },
      { title: "Mitosis and the cell cycle", video: "https://www.youtube.com/watch?v=skPOXcVvS5c" },
    ],
  },
  {
    id: "physics-motion",
    title: "Motion and Kinematics",
    description: "How things move: position, velocity and acceleration.",
    category: "Physics",
    lessons: [
      { title: "Motion in a straight line", video: "https://www.youtube.com/watch?v=ZM8ECpBuQYE" },
      { title: "Kinematics basics", video: "https://www.youtube.com/watch?v=9BCNWoaaZ5I" },
    ],
  },
  {
    id: "chemistry-atoms",
    title: "Atoms and the Nucleus",
    description: "Start chemistry with what everything is made of.",
    category: "Chemistry",
    lessons: [
      { title: "The nucleus", video: "https://www.youtube.com/watch?v=FSyAehMdpyI" },
    ],
  },
  {
    id: "world-history",
    title: "World History Highlights",
    description: "Big turning points that shaped the modern world.",
    category: "History",
    lessons: [
      { title: "The Agricultural Revolution", video: "https://www.youtube.com/watch?v=Yocja_N5s1I" },
      { title: "How World War I started", video: "https://www.youtube.com/watch?v=Cd2ch4XV84s" },
    ],
  },

  // Copy this block to start a new course:
  // {
  //   id: "my-course",
  //   title: "My Course",
  //   description: "What students will learn.",
  //   category: "Subject",
  //   lessons: [
  //     { title: "Lesson 1", video: "https://www.youtube.com/watch?v=VIDEO_ID" },
  //   ],
  // },
];
