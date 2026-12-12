/*
  ============================================================
  COURSES — edit this file to add or change courses.
  ============================================================

  How to add a course:
    1. Copy one whole course block below (from { to },).
    2. Paste it inside the list, before the final  ];
    3. Change the title, description and lessons.
    4. For each lesson, give a title and paste a YouTube link.

  Any normal YouTube link works, for example:
    https://www.youtube.com/watch?v=VIDEO_ID
    https://youtu.be/VIDEO_ID
    https://www.youtube.com/shorts/VIDEO_ID

  Tips:
    - Keep the quote marks " " around every text.
    - Put a comma , after each lesson and each course block.
    - "id" must be unique, short, with no spaces (it appears in the page link).
*/

const SITE = {
  name: "StudyHub",
  tagline: "Free video courses. No sign-up, just learn.",
};

const COURSES = [
  {
    id: "web-basics",
    title: "Web Development Basics",
    description: "Start building websites with HTML, CSS and JavaScript. (Sample course: replace with your own.)",
    category: "Programming",
    lessons: [
      { title: "Full stack web development for beginners", video: "https://www.youtube.com/watch?v=nu_pCVPKzTk" },
      { title: "Workshop introduction: HTML, CSS, JS", video: "https://www.youtube.com/watch?v=hkEmXLuxS2M" },
      { title: "Responsive web design", video: "https://www.youtube.com/watch?v=YNcncncRl7I" },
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
